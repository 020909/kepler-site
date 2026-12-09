#!/usr/bin/env node
// Pulls every product fact the site shows out of the private kepler-app repo
// and writes it into content/ and public/media/, so the site builds on Vercel
// without access to the app repo. Run: npm run sync  (KEPLER_APP overrides the path)
import { readFileSync, writeFileSync, copyFileSync, mkdirSync, statSync, readdirSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import path from 'node:path'
import os from 'node:os'

const APP = process.env.KEPLER_APP ?? path.join(os.homedir(), 'Desktop/kepler-app')
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..')
const out = (...p) => path.join(ROOT, ...p)
const app = (...p) => path.join(APP, ...p)

mkdirSync(out('content/docs'), { recursive: true })
mkdirSync(out('public/media/stills'), { recursive: true })

// 1. Docs published on /docs, copied verbatim.
export const DOCS = ['kepler-for-robotics-teams.md', 'your-eval.md', 'ci-gate.md', 'datasets.md', 'claims.md', 'adapters.md', 'deployment-limits.md']
for (const f of DOCS) copyFileSync(app('docs', f), out('content/docs', f))

// 2. Release facts from the built dmgs.
const pkg = JSON.parse(readFileSync(app('package.json'), 'utf8'))
const plist = (arch, key) =>
  execFileSync('plutil', ['-extract', key, 'raw', app('dist', `Kepler-${arch}.app/Contents/Info.plist`)]).toString().trim()
const assets = ['arm64', 'x64'].map((arch) => {
  const file = `Kepler-${arch}.dmg`
  return {
    arch,
    label: arch === 'arm64' ? 'Apple Silicon' : 'Intel',
    file,
    bytes: statSync(app('dist', file)).size,
    sha256: readFileSync(app('dist', `${file}.sha256`), 'utf8').split(/\s+/)[0],
    minMacOS: plist(arch, 'LSMinimumSystemVersion'),
  }
})
const releasePage = readFileSync(app('site/index.html'), 'utf8')
// "…build 7d1ae2cb5. The dmgs above were built on 8 December 2026 from a clean tree…"
const commit = releasePage.match(/([0-9a-f]{9})\. The dmgs above were built on/)?.[1]
if (!commit) throw new Error('could not read the packaged commit from site/index.html')

// 2b. Linux x64 builds. They are built by kepler-app's .github/workflows/linux.yml, not on this Mac, so
// their sizes and hashes are read from the published release and its .sha256 files.
const REPO = process.env.KEPLER_RELEASES_REPO ?? '020909/kepler-releases'
const tag = `v${pkg.version}`
const gh = (...args) => execFileSync('gh', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] })
const published = JSON.parse(gh('release', 'view', tag, '--repo', REPO, '--json', 'assets')).assets
const LINUX = [
  { kind: 'deb', label: 'Ubuntu (.deb)', file: `Kepler-${pkg.version}-amd64.deb` },
  { kind: 'appimage', label: 'AppImage', file: `Kepler-${pkg.version}-x86_64.AppImage` },
]
const linux = LINUX.map((l) => {
  const a = published.find((x) => x.name === l.file)
  if (!a) throw new Error(`${l.file} is not published on ${REPO}@${tag}`)
  const sha256 = gh('release', 'download', tag, '--repo', REPO, '--pattern', `${l.file}.sha256`, '--output', '-').split(/\s+/)[0]
  if (!/^[0-9a-f]{64}$/.test(sha256)) throw new Error(`bad sha256 for ${l.file}`)
  return { ...l, arch: 'x64', bytes: a.size, sha256, minOS: 'Ubuntu 22.04' }
})

const facts = {
  version: pkg.version,
  minMacOS: assets[0].minMacOS,
  // src/shared/environment.ts pythonMinFor: MuJoCo 4.0.1 (Apple Silicon, Linux) needs 3.11+; the Intel Mac's 3.4.0 pin keeps 3.10.
  python: { 'darwin-x64': '3.10–3.13', 'darwin-arm64': '3.11–3.13', 'linux-x64': '3.11–3.13' },
  commit,
  builtOn: '2026-12-08', // site/index.html: built 8 December 2026
  assets,
  linux,
}
writeFileSync(out('content/app-facts.json'), JSON.stringify(facts, null, 2) + '\n')

// 3. Changelog lines for every released version in CHANGELOG.md, newest first. Internal file references are dropped.
// Each older version's commit is read from its published release notes ("built from <commit>").
const changelog = readFileSync(app('CHANGELOG.md'), 'utf8')
const sections = changelog.split(/^## /m).slice(1).filter((s) => /^\d+\.\d+\.\d+\S* — /.test(s))
if (!sections[0]?.startsWith(pkg.version)) throw new Error(`CHANGELOG.md has no ${pkg.version} section at the top`)
const notesCommit = (v) => {
  try { return gh('release', 'view', `v${v}`, '--repo', REPO, '--json', 'body', '--jq', '.body').match(/built from ([0-9a-f]{9})/)?.[1] ?? null } catch { return null }
}
const entries = sections.map((section) => {
  const version = section.split(/\s/)[0]
  const date = section.match(/\((\d{1,2} \w{3} \d{4})\)/)?.[1]
  const lines = section.split('\n').filter((l) => l.startsWith('- ')).map((l) =>
    l.slice(2).replace(/\s*\(`[^`]*`\)/g, '').replace(/\s+/g, ' ').trim())
  return { version, date, commit: version === pkg.version ? commit : notesCommit(version), lines }
})
writeFileSync(out('content/changelog.json'), JSON.stringify(entries, null, 2) + '\n')

// 4. One real PushT episode (Diffusion Policy vs VQ-BeT model test) for the hero trace.
const auditDir = app('examples/model-tests/diffusion-vs-vqbet-pusht/audit/a')
const episode = readdirSync(auditDir).filter((f) => f.endsWith('.jsonl')).sort()[0]
const rows = readFileSync(path.join(auditDir, episode), 'utf8').trim().split('\n').map((l) => JSON.parse(l))
const seed = rows.find((r) => r.t === 'reset').seed
const steps = rows.filter((r) => r.t === 'step')
writeFileSync(out('content/trace-pusht.json'), JSON.stringify({
  source: `examples/model-tests/diffusion-vs-vqbet-pusht/audit/a/${episode}`,
  task: 'PushT', seed,
  agentX: steps.map((r) => Math.round(r.agent[0] * 10) / 10),
  agentY: steps.map((r) => Math.round(r.agent[1] * 10) / 10),
  gap: steps.map((r) => Math.round(r.gap * 10) / 10),
}) + '\n')

// 5. Screens from the shipped build (pre 7 Dec overhaul; the dmg was built from db5aa1c02).
const STILLS = {
  'comparison-card.png': 'site/stills/comparison-card.png',
  'wall.png': 'site/stills/wall.png',
  'data-flagged.png': 'site/stills/data-flagged.png',
  'visualise.png': 'site/stills/visualise.png',
  'home.png': 'site/stills/home.png',
  'watch-chart.png': 'docs/design/sota-frames/kepler/launch/launch-watch-chart-1440x900.png',
  'data-zarr.png': 'docs/design/sota-frames/kepler/beta-after/beta-data-zarr-full-1440x900-dark.png',
  'visualise-mcap.png': 'docs/design/sota-frames/kepler/beta-after/beta-visualise-mcap-full-1440x900-dark.png',
  'train-project.png': 'docs/design/sota-frames/kepler/beta-after/beta-train-project-full-1440x900-dark.png',
  'agent.png': 'docs/design/sota-frames/kepler/beta-after/beta-agent-full-1440x900-dark.png',
  'code.png': 'docs/design/sota-frames/kepler/beta-after/beta-code-empty-1440x900-dark.png',
}
for (const [name, src] of Object.entries(STILLS)) copyFileSync(app(src), out('public/media/stills', name))

console.log(`synced ${DOCS.length} docs, ${Object.keys(STILLS).length} stills, ${entries.length} changelog entries, ${pkg.version} @ ${facts.commit} (${assets.length} dmgs, ${linux.length} Linux)`)
