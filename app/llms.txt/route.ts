import { COMPARE } from '@/content/compare'
import { FORMATS, LIMITS, MODEL_SOURCES, SIMULATORS } from '@/content/facts'
import { DOCS, docHref } from '@/lib/docs-meta'
import { release } from '@/lib/releases'
import { SITE_URL } from '@/lib/site'

// https://llmstxt.org: a plain summary of the site for language models and AI search.
export function GET() {
  const lines = [
    '# Kepler',
    '',
    `> Kepler is a desktop app for physical AI by Kyros Labs, for macOS and Linux. It tests robot policies fairly (two models on the same starts, paired 95% interval), ranks the episodes in a robot dataset worst first, and proves what changed with signed results. Version ${release.version}, free during beta, simulation only, macOS ${release.minMacOS.replace(/\.0$/, '')} or newer on Apple Silicon and Intel, and Linux x64 (Ubuntu 22.04 or newer) as a .deb or AppImage. No Windows build.`,
    '',
    `Reads: ${FORMATS.map((f) => `${f.name} (${f.detail})`).join('; ')}.`,
    `Tests: ${MODEL_SOURCES.map((m) => `${m.name} (${m.detail})`).join('; ')}.`,
    `Simulators: ${SIMULATORS.join(', ')}.`,
    'Use it for: robot policy evaluation, VLA model evaluation (pi0, pi05, GR00T), a LeRobot dataset viewer (v3, v2.1), rosbag2 MCAP episode quality, importing Isaac Lab Arena results, and a CI gate for robot checkpoints.',
    '',
    '## Docs',
    ...DOCS.map((d) => `- [${d.title}](${SITE_URL}${docHref(d)})`),
    '',
    '## Compare',
    ...COMPARE.map((c) => `- [${c.title}](${SITE_URL}/compare/${c.slug}): ${c.summary}`),
    '',
    '## Limits',
    ...LIMITS.map((l) => `- ${l.title} ${l.body}`),
    '',
    '## Pages',
    `- [Product](${SITE_URL}/product)`,
    `- [Download the beta](${SITE_URL}/download)`,
    `- [Pricing](${SITE_URL}/pricing)`,
    `- [Research](${SITE_URL}/research)`,
    '',
  ]
  return new Response(lines.join('\n'), { headers: { 'content-type': 'text/plain; charset=utf-8' } })
}
