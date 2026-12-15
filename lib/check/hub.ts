// Reads a LeRobot dataset straight from the Hugging Face Hub over HTTP (browser or Node), only the
// columns the quality checks need, and turns it into per-episode signals for rankQuality.
import { asyncBufferFromUrl, cachedAsyncBuffer, parquetReadObjects, type AsyncBuffer } from 'hyparquet'
import { rankQuality, type EpisodeQuality, type EpisodeSignal } from './quality'

/** Frames the browser will read live. Above this the page points at a precomputed report or the app. */
export const LIVE_FRAME_LIMIT = 200_000
/** LeRobot v2 keeps one file per episode; past this many, an even sample is read (Hub rate limits). */
export const V2_EPISODE_SAMPLE = 300

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

/** fetch with backoff on 429 and 5xx, honouring Retry-After. The Hub limits anonymous requests per IP. */
async function hubFetch(url: string, init?: RequestInit, tries = 4): Promise<Response> {
  for (let attempt = 0; ; attempt += 1) {
    const response = await fetch(url, init)
    if ((response.status !== 429 && response.status < 500) || attempt >= tries - 1) return response
    const after = Number(response.headers.get('retry-after'))
    await sleep(Number.isFinite(after) && after > 0 ? Math.min(after, 60) * 1000 : 1500 * 2 ** attempt)
  }
}

/**
 * Small files (every v2 episode file, most v3 files) are read whole in one Hub request. Large ones are
 * read by range, only the columns asked for, using the size from the file listing: the Xet CDN behind
 * newer uploads answers HEAD with 404, so a size cannot be asked for per file.
 */
async function openFile(url: string, size: number | undefined): Promise<AsyncBuffer> {
  if (size === undefined || size <= 24_000_000) {
    const body = await hubFetch(url)
    if (!body.ok) throw new Error(`GET ${body.status}`)
    return body.arrayBuffer()
  }
  return cachedAsyncBuffer(await asyncBufferFromUrl({ url, byteLength: size }))
}

export interface HubInfo {
  readonly repo: string
  readonly version: string
  readonly fps: number
  readonly totalEpisodes: number
  readonly totalFrames: number
  readonly robot: string | null
  readonly stateNames: readonly string[] | null
  readonly hasState: boolean
  readonly dataPath: string
  readonly chunksSize: number
}

export interface CheckReport {
  readonly repo: string
  readonly version: string
  readonly robot: string | null
  readonly fps: number
  readonly totalEpisodes: number
  readonly checkedEpisodes: number
  /** True when only an even sample of a v2 dataset's episode files was read. */
  readonly sampled: boolean
  readonly totalFrames: number
  readonly checkedSeconds: number
  readonly stateNames: readonly string[] | null
  readonly episodes: readonly EpisodeQuality[]
  readonly ms: number
  readonly checkedAt: string
}

export class CheckError extends Error {
  constructor(
    message: string,
    readonly kind: 'input' | 'not-found' | 'not-lerobot' | 'too-large' | 'network',
  ) {
    super(message)
  }
}

/** Accepts org/name, a huggingface.co dataset URL (any sub-page), or hf.co/datasets/... */
export function parseRepo(input: string): string | null {
  const text = input.trim().replace(/^["'<]+|[>"']+$/g, '')
  if (text === '') return null
  const url = text.match(/^(?:https?:\/\/)?(?:www\.)?(?:huggingface\.co|hf\.co)\/datasets\/([^/?#\s]+)\/([^/?#\s]+)/i)
  if (url) return `${url[1]}/${url[2]}`
  const bare = text.match(/^([A-Za-z0-9][\w.-]*)\/([\w.-]+)$/)
  return bare ? `${bare[1]}/${bare[2]}` : null
}

function base(repo: string): string {
  return `https://huggingface.co/datasets/${repo}/resolve/main/`
}

function names(feature: unknown): string[] | null {
  const raw = (feature as { names?: unknown } | undefined)?.names
  if (Array.isArray(raw)) return raw.map(String)
  if (raw && typeof raw === 'object') {
    const first = Object.values(raw as Record<string, unknown>).find(Array.isArray)
    if (first) return (first as unknown[]).map(String)
  }
  return null
}

export async function loadInfo(repo: string): Promise<HubInfo> {
  let response: Response
  try {
    response = await hubFetch(`${base(repo)}meta/info.json`)
  } catch {
    throw new CheckError('Could not reach Hugging Face. Check your connection and try again.', 'network')
  }
  if (response.status === 401 || response.status === 403 || response.status === 404) {
    throw new CheckError(`No public LeRobot dataset at ${repo}. Private and gated datasets can't be read from the browser; Kepler checks them on your machine.`, 'not-found')
  }
  if (!response.ok) throw new CheckError(`Hugging Face answered ${response.status}. Try again in a minute.`, 'network')
  const info = (await response.json()) as Record<string, unknown>
  const features = (info.features ?? {}) as Record<string, unknown>
  if (!('action' in features) || typeof info.data_path !== 'string') {
    throw new CheckError(`${repo} isn't a LeRobot dataset with actions, so there is nothing to check here yet. Kepler reads ROS 2 bags, HDF5, RLDS and Zarr on your machine.`, 'not-lerobot')
  }
  return {
    repo,
    version: String(info.codebase_version ?? ''),
    fps: Number(info.fps ?? 0),
    totalEpisodes: Number(info.total_episodes ?? 0),
    totalFrames: Number(info.total_frames ?? 0),
    robot: typeof info.robot_type === 'string' && info.robot_type !== '' ? info.robot_type : null,
    stateNames: names(features['observation.state']),
    hasState: 'observation.state' in features,
    dataPath: info.data_path,
    chunksSize: Number(info.chunks_size ?? 1000),
  }
}

async function dataFiles(info: HubInfo, sample: number): Promise<{ path: string; size?: number }[]> {
  if (info.version.startsWith('v2')) {
    const count = Math.min(info.totalEpisodes, sample)
    const step = info.totalEpisodes / Math.max(count, 1)
    return Array.from({ length: count }, (_, i) => Math.floor(i * step)).map((episode) => ({ path:
      info.dataPath.replace(/\{episode_chunk(?::0?(\d+)d)?\}/, (_m, w) => String(Math.floor(episode / info.chunksSize)).padStart(Number(w ?? 0), '0')).replace(/\{episode_index(?::0?(\d+)d)?\}/, (_m, w) => String(episode).padStart(Number(w ?? 0), '0')) }),
    )
  }
  const response = await hubFetch(`https://huggingface.co/api/datasets/${info.repo}/tree/main/data?recursive=true`)
  if (!response.ok) throw new CheckError('Could not list the dataset files on Hugging Face. Try again in a minute.', 'network')
  const tree = (await response.json()) as { type: string; path: string; size?: number }[]
  return tree
    .filter((entry) => entry.type === 'file' && entry.path.endsWith('.parquet'))
    .map((entry) => ({ path: entry.path, ...(typeof entry.size === 'number' ? { size: entry.size } : {}) }))
    .sort((a, b) => a.path.localeCompare(b.path))
}

function num(value: unknown): number {
  return typeof value === 'bigint' ? Number(value) : Number(value)
}

function vec(value: unknown): number[] {
  if (Array.isArray(value)) return value.map(num)
  if (ArrayBuffer.isView(value)) return Array.from(value as unknown as ArrayLike<number>, Number)
  return []
}

async function pool<T>(items: readonly T[], size: number, work: (item: T) => Promise<void>): Promise<void> {
  let next = 0
  await Promise.all(
    Array.from({ length: Math.min(size, items.length) }, async () => {
      while (next < items.length) await work(items[next++]!)
    }),
  )
}

export interface CheckOptions {
  readonly onProgress?: (done: number, total: number) => void
  /** Allow datasets over LIVE_FRAME_LIMIT (the precompute script in Node sets this). */
  readonly unlimited?: boolean
  /** v2 episode files to read at most, evenly spaced. */
  readonly sample?: number
}

export async function checkDataset(repo: string, options: CheckOptions = {}): Promise<CheckReport> {
  const started = Date.now()
  const info = await loadInfo(repo)
  if (!options.unlimited && info.totalFrames > LIVE_FRAME_LIMIT) {
    throw new CheckError(`${repo} has ${info.totalFrames.toLocaleString('en-US')} frames, too many to read in a browser tab.`, 'too-large')
  }
  const files = await dataFiles(info, options.sample ?? V2_EPISODE_SAMPLE)
  const wanted = ['episode_index', 'timestamp', 'action', ...(info.hasState ? ['observation.state'] : [])]
  const byEpisode = new Map<number, { timestamps: number[]; states: number[][]; actions: number[][] }>()
  let done = 0
  let failed = 0
  options.onProgress?.(0, files.length)
  await pool(files, 3, async ({ path, size }) => {
    let rows: Record<string, unknown>[]
    try {
      const file = await openFile(base(repo) + path, size)
      rows = (await parquetReadObjects({ file, columns: wanted })) as Record<string, unknown>[]
    } catch {
      // A missing or unreadable file is skipped (v2 datasets can have holes in their episode
      // numbering); the whole check only fails when a fifth of the files cannot be read.
      failed += 1
      done += 1
      options.onProgress?.(done, files.length)
      if (failed > Math.max(2, files.length * 0.2)) throw new CheckError(`Could not read ${path} and ${failed - 1} other files from Hugging Face. Try again in a minute.`, 'network')
      return
    }
    for (const row of rows) {
      const episode = num(row['episode_index'])
      let entry = byEpisode.get(episode)
      if (!entry) {
        entry = { timestamps: [], states: [], actions: [] }
        byEpisode.set(episode, entry)
      }
      entry.timestamps.push(num(row['timestamp']))
      entry.actions.push(vec(row['action']))
      if (info.hasState) entry.states.push(vec(row['observation.state']))
    }
    done += 1
    options.onProgress?.(done, files.length)
  })
  const signals: EpisodeSignal[] = [...byEpisode.entries()]
    .sort((a, b) => a[0] - b[0])
    .map(([episode, entry]) => ({ episode, ...entry }))
  const skip = (info.stateNames ?? []).flatMap((name, d) => (/pad|gripper|grip\b|finger/i.test(name) ? [d] : []))
  const episodes = rankQuality(signals, info.fps, new Map(), skip)
  return {
    repo,
    version: info.version,
    robot: info.robot,
    fps: info.fps,
    totalEpisodes: info.totalEpisodes,
    checkedEpisodes: episodes.length,
    sampled: files.length < info.totalEpisodes && info.version.startsWith('v2'),
    totalFrames: info.totalFrames,
    checkedSeconds: episodes.reduce((sum, e) => sum + e.seconds, 0),
    stateNames: info.stateNames,
    episodes,
    ms: Date.now() - started,
    checkedAt: new Date().toISOString(),
  }
}
