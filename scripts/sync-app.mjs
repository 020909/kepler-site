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
// "…db5aa1c02. The dmgs above were built on 6 December 2026 from a clean tree…"
const commit = releasePage.match(/([0-9a-f]{9})\. The dmgs above were built on/)?.[1]
const facts = {
  version: pkg.version,
  minMacOS: assets[0].minMacOS,
  python: '3.10–3.13', // site/index.html, "Physics needs Python 3.10–3.13."
  commit: commit ?? null,
  builtOn: '2026-12-06', // site/index.html footer: built 6 Dec 2026
  assets,
}
if (!facts.commit) throw new Error('could not read the packaged commit from site/index.html')
writeFileSync(out('content/app-facts.json'), JSON.stringify(facts, null, 2) + '\n')

// 3. Changelog lines for this version, from CHANGELOG.md. Internal file references are dropped.
const changelog = readFileSync(app('CHANGELOG.md'), 'utf8')
const section = changelog.split(/^## /m).find((s) => s.startsWith(pkg.version))
if (!section) throw new Error(`CHANGELOG.md has no ${pkg.version} section`)
const date = section.match(/\((\d{1,2} \w{3} \d{4})\)/)?.[1]
const lines = section.split('\n').filter((l) => l.startsWith('- ')).map((l) =>
  l.slice(2).replace(/\s*\(`[^`]*`\)/g, '').replace(/\s+/g, ' ').trim())
writeFileSync(out('content/changelog.json'), JSON.stringify([{ version: pkg.version, date, commit: facts.commit, lines }], null, 2) + '\n')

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
  'evaluate-result.png': 'docs/design/sota-frames/kepler/beta-after/beta-evaluate-result-full-1440x900-dark.png',
  'data-mcap.png': 'docs/design/sota-frames/kepler/beta-after/beta-data-mcap-full-1440x900-dark.png',
  'data-zarr.png': 'docs/design/sota-frames/kepler/beta-after/beta-data-zarr-full-1440x900-dark.png',
  'visualise-mcap.png': 'docs/design/sota-frames/kepler/beta-after/beta-visualise-mcap-full-1440x900-dark.png',
  'train-project.png': 'docs/design/sota-frames/kepler/beta-after/beta-train-project-full-1440x900-dark.png',
  'agent.png': 'docs/design/sota-frames/kepler/beta-after/beta-agent-full-1440x900-dark.png',
  'code.png': 'docs/design/sota-frames/kepler/beta-after/beta-code-empty-1440x900-dark.png',
  'replay.png': 'docs/design/sota-frames/kepler/beta-after/beta-replay-empty-1440x900-dark.png',
}
for (const [name, src] of Object.entries(STILLS)) copyFileSync(app(src), out('public/media/stills', name))

console.log(`synced ${DOCS.length} docs, ${Object.keys(STILLS).length} stills, ${pkg.version} @ ${facts.commit}`)
