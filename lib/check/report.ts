// The shape the /check page renders, for a live check and for a precomputed one alike. Only the
// flagged episodes are kept, so a report for 1,200 episodes stays a few kilobytes.
import type { CheckReport } from './hub'
import type { QualityFlagCode } from './quality'

export type Problem = 'dead-sensor' | 'idle' | 'motion' | 'gaps' | 'clipped' | 'short' | 'camera'

export interface ReportFlag {
  readonly code: QualityFlagCode
  readonly line: string
  readonly sentence: string
  readonly dims?: readonly number[]
  readonly seconds?: number
  readonly at?: number
}

export interface ReportEpisode {
  readonly episode: number
  readonly seconds: number
  readonly score: number
  readonly flags: readonly ReportFlag[]
}

export interface Report {
  readonly repo: string
  readonly version: string
  readonly robot: string | null
  readonly fps: number
  readonly totalEpisodes: number
  readonly checkedEpisodes: number
  readonly sampled?: boolean
  readonly checkedSeconds: number
  readonly stateNames: readonly string[] | null
  readonly ms: number
  readonly checkedAt: string
  readonly source: 'live' | 'precomputed'
  /** Flagged episodes only, worst first. */
  readonly flagged: readonly ReportEpisode[]
  /** Episodes with at least one flag of each problem. */
  readonly counts: Readonly<Record<Problem, number>>
}

export const PROBLEM_OF: Readonly<Record<QualityFlagCode, Problem>> = {
  stuck: 'dead-sensor',
  frozen: 'dead-sensor',
  idle: 'idle',
  jerky: 'motion',
  'high-freq': 'motion',
  gaps: 'gaps',
  saturated: 'clipped',
  short: 'short',
  camera: 'camera',
}

/** Plain words for each problem, ordered by how much it hurts training. */
export const PROBLEMS: readonly { id: Problem; title: string; plain: string }[] = [
  { id: 'dead-sensor', title: 'Dead sensors', plain: 'A joint reads 0 or never moves while the robot is being told to move it. The robot learns from a position that never happened.' },
  { id: 'short', title: 'Aborted takes', plain: 'Episodes far shorter than the rest, usually a demo that was stopped halfway.' },
  { id: 'gaps', title: 'Dropped frames', plain: 'Frames missing from the recording, so the actions and the cameras drift out of step.' },
  { id: 'clipped', title: 'Clipped commands', plain: 'Commands stuck at the dataset’s own limit, so what was recorded is not what the operator asked for.' },
  { id: 'motion', title: 'Jerky motion', plain: 'Teleoperation with corrections and tremor far rougher than the rest of the dataset. The policy copies it.' },
  { id: 'idle', title: 'Idle time', plain: 'The robot sits still for seconds at the start or end, which teaches the policy to wait.' },
  { id: 'camera', title: 'Camera mismatch', plain: 'The camera footage and the joint data cover different lengths of time.' },
]

export function toReport(full: CheckReport, source: Report['source']): Report {
  const counts: Record<Problem, number> = { 'dead-sensor': 0, idle: 0, motion: 0, gaps: 0, clipped: 0, short: 0, camera: 0 }
  const flagged: ReportEpisode[] = []
  for (const episode of full.episodes) {
    if (episode.flags.length === 0) continue
    const seen = new Set<Problem>()
    for (const flag of episode.flags) seen.add(PROBLEM_OF[flag.code])
    for (const problem of seen) counts[problem] += 1
    flagged.push({
      episode: episode.episode,
      seconds: Math.round(episode.seconds * 10) / 10,
      score: episode.score,
      flags: episode.flags.map((f) => ({
        code: f.code,
        line: f.line,
        sentence: f.sentence,
        ...(f.dims ? { dims: f.dims } : {}),
        ...(f.seconds !== undefined ? { seconds: Math.round(f.seconds * 10) / 10 } : {}),
        ...(f.at !== undefined ? { at: Math.round(f.at * 10) / 10 } : {}),
      })),
    })
  }
  return {
    repo: full.repo,
    version: full.version,
    robot: full.robot,
    fps: full.fps,
    totalEpisodes: full.totalEpisodes,
    checkedEpisodes: full.checkedEpisodes,
    sampled: full.sampled,
    checkedSeconds: Math.round(full.checkedSeconds),
    stateNames: full.stateNames,
    ms: full.ms,
    checkedAt: full.checkedAt,
    source,
    flagged,
    counts,
  }
}

export function jointName(report: Pick<Report, 'stateNames'>, dim: number): string {
  const raw = report.stateNames?.[dim]
  return raw ? raw.replace(/\.pos$/, '') : `joint ${dim}`
}

/** The one-line human description of a flag, with joint names where the dataset gives them. */
export function describe(report: Pick<Report, 'stateNames'>, flag: ReportFlag, episodeSeconds?: number): string {
  const joints = (flag.dims ?? []).map((d) => jointName(report, d)).join(', ')
  switch (flag.code) {
    case 'stuck':
      return `${joints} read${flag.dims?.length === 1 ? 's' : ''} exactly 0 for ${flag.seconds ?? 0} s while being commanded to move`
    case 'frozen':
      return `${joints} never move${flag.dims?.length === 1 ? 's' : ''} for the whole ${episodeSeconds ? `${Math.round(episodeSeconds)} s ` : ''}episode while the other joints do`
    default:
      return flag.line
  }
}

export function datasetUrl(repo: string): string {
  return `https://huggingface.co/datasets/${repo}`
}

/** LeRobot's own visualiser, opened on one episode. */
export function episodeUrl(repo: string, episode: number): string {
  return `https://huggingface.co/spaces/lerobot/visualize_dataset?path=${encodeURIComponent(`/${repo}/episode_${episode}`)}`
}
