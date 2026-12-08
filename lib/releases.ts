import appFacts from '@/content/app-facts.json'
import releasesJson from '@/content/releases.json'

export type Arch = 'arm64' | 'x64'

export type ReleaseAsset = {
  arch: Arch
  label: string
  file: string
  bytes: number
  sha256: string
  minMacOS: string
  url: string
}

export type Release = {
  version: string
  tag: string
  date: string
  commit: string
  minMacOS: string
  python: string
  repo: string
  assets: ReleaseAsset[]
}

/** The release the site offers. Written by scripts/publish-release.mjs from content/app-facts.json. */
export const release = releasesJson as Release

/** Decimal megabytes, one decimal place, as the app's release page prints them (189,290,673 → "189.3 MB"). */
export function formatMB(bytes: number): string {
  return `${(bytes / 1_000_000).toFixed(1)} MB`
}

export function formatBytes(bytes: number): string {
  return `${bytes.toLocaleString('en-US')} bytes`
}

export function asset(arch: Arch): ReleaseAsset {
  const a = release.assets.find((x) => x.arch === arch)
  if (!a) throw new Error(`no ${arch} asset in content/releases.json`)
  return a
}

export const facts = appFacts
