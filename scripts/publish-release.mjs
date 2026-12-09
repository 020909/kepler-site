#!/usr/bin/env node
// Publishes the dmgs recorded in content/app-facts.json to the public releases repo
// and writes content/releases.json, the only source of download links on the site.
// Idempotent: an existing release keeps assets whose size already matches.
import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import path from 'node:path'
import os from 'node:os'

const REPO = process.env.KEPLER_RELEASES_REPO ?? '020909/kepler-releases'
const APP = process.env.KEPLER_APP ?? path.join(os.homedir(), 'Desktop/kepler-app')
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..')
const facts = JSON.parse(readFileSync(path.join(ROOT, 'content/app-facts.json'), 'utf8'))
const changelog = JSON.parse(readFileSync(path.join(ROOT, 'content/changelog.json'), 'utf8'))
const tag = `v${facts.version}`
const gh = (...args) => execFileSync('gh', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] })
const tryGh = (...args) => { try { return gh(...args) } catch { return null } }
const dryRun = process.argv.includes('--write-only')

if (!dryRun) {
  if (tryGh('repo', 'view', REPO, '--json', 'name') === null) {
    gh('repo', 'create', REPO, '--public', '--description', 'Kepler for macOS: release downloads (dmg + SHA-256). Source is private.')
    const readme = `# Kepler releases\n\nDownloads for Kepler, the Mac app by Kyros Labs that tests robot models fairly, catches the bad episodes and proves what changed.\n\nEach release holds the Apple Silicon and Intel dmg and a \`.sha256\` file for each. Check what arrived with:\n\n\`\`\`\nshasum -a 256 Kepler-arm64.dmg\n\`\`\`\n\nThe builds are unsigned betas and run simulation only. See https://kyroslabs.tech/download for install steps and https://kyroslabs.tech/changelog for what changed.\n\nThe source code is not in this repository.\n`
    gh('api', '-X', 'PUT', `repos/${REPO}/contents/README.md`, '-f', 'message=Add README', '-f', `content=${Buffer.from(readme).toString('base64')}`)
  }
  const entry = changelog.find((c) => c.version === facts.version)
  const notes = `Kepler ${facts.version}, built from ${facts.commit}. macOS ${facts.minMacOS} or newer. Unsigned; simulation only.\n\n${entry.lines.map((l) => `- ${l}`).join('\n')}\n\n${facts.assets.map((a) => `${a.file}  ${a.bytes} bytes  sha256 ${a.sha256}`).join('\n')}\n`
  const files = facts.assets.flatMap((a) => [path.join(APP, 'dist', a.file), path.join(APP, 'dist', `${a.file}.sha256`)])
  for (const f of files) if (!existsSync(f)) throw new Error(`missing ${f}`)
  const existing = tryGh('release', 'view', tag, '--repo', REPO, '--json', 'assets')
  if (existing === null) {
    gh('release', 'create', tag, ...files, '--repo', REPO, '--title', `Kepler ${facts.version}`, '--notes', notes, '--prerelease')
  } else {
    const have = new Map(JSON.parse(existing).assets.map((a) => [a.name, a.size]))
    const missing = files.filter((f) => have.get(path.basename(f)) !== Number(execFileSync('stat', ['-f%z', f]).toString().trim()))
    if (missing.length) gh('release', 'upload', tag, ...missing, '--repo', REPO, '--clobber')
  }
}

const release = {
  version: facts.version,
  tag,
  date: changelog.find((c) => c.version === facts.version).date,
  commit: facts.commit,
  minMacOS: facts.minMacOS,
  python: facts.python,
  repo: REPO,
  assets: facts.assets.map((a) => ({ ...a, url: `https://github.com/${REPO}/releases/download/${tag}/${a.file}` })),
  // Linux x64 builds come from kepler-app's Linux workflow and are uploaded there; sync-app.mjs reads them back.
  linux: (facts.linux ?? []).map((a) => ({ ...a, url: `https://github.com/${REPO}/releases/download/${tag}/${a.file}` })),
}
writeFileSync(path.join(ROOT, 'content/releases.json'), JSON.stringify(release, null, 2) + '\n')
console.log(`releases.json → ${REPO}@${tag}`)
