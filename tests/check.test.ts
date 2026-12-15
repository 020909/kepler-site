import { describe, expect, it } from 'vitest'
import { parseRepo } from '@/lib/check/hub'
import { rankQuality, type EpisodeSignal } from '@/lib/check/quality'
import { toReport } from '@/lib/check/report'

describe('parseRepo', () => {
  it('reads every way people paste a dataset', () => {
    expect(parseRepo('lerobot/pusht')).toBe('lerobot/pusht')
    expect(parseRepo('https://huggingface.co/datasets/lerobot/pusht')).toBe('lerobot/pusht')
    expect(parseRepo('huggingface.co/datasets/lerobot/svla_so101_pickplace/tree/main/data')).toBe('lerobot/svla_so101_pickplace')
    expect(parseRepo('https://hf.co/datasets/org/name.v2?x=1')).toBe('org/name.v2')
    expect(parseRepo('  <lerobot/pusht>  ')).toBe('lerobot/pusht')
  })
  it('rejects things that are not a dataset', () => {
    expect(parseRepo('')).toBeNull()
    expect(parseRepo('pusht')).toBeNull()
    expect(parseRepo('https://example.com/a/b')).toBeNull()
  })
})

/** Two-joint episode: joint 0 tracks its command; joint 1 follows unless `dead` says it reads 0. */
function episode(index: number, dead: (frame: number) => boolean = () => false, coarse = false): EpisodeSignal {
  const timestamps: number[] = []
  const states: number[][] = []
  const actions: number[][] = []
  for (let i = 0; i < 300; i += 1) {
    const command = [Math.sin(i / 20) * 30, -45 + Math.sin(i / 15) * 10]
    timestamps.push(i / 30)
    actions.push(command)
    const measured = command.map((c) => c + Math.cos(i * 7.1) * 0.01)
    if (coarse) measured[1] = Math.round(command[1]! / 5) * 5
    if (dead(i)) measured[1] = 0
    states.push(measured)
  }
  return { episode: index, timestamps, states, actions }
}

describe('dead sensor check', () => {
  it('flags a joint reading exactly 0 while commanded near -45 degrees', () => {
    const signals = [episode(0), episode(1, (i) => i >= 100 && i < 220), episode(2)]
    const ranked = rankQuality(signals, 30)
    const bad = ranked.find((e) => e.episode === 1)!
    const flag = bad.flags.find((f) => f.code === 'stuck')
    expect(flag?.dims).toEqual([1])
    expect(flag?.seconds).toBeCloseTo(4, 1)
    const report = toReport({ repo: 'a/b', version: 'v3.0', robot: null, fps: 30, totalEpisodes: 3, checkedEpisodes: 3, sampled: false, totalFrames: 900, checkedSeconds: 30, stateNames: ['j0', 'j1'], episodes: ranked, ms: 1, checkedAt: '' }, 'live')
    expect(report.counts['dead-sensor']).toBe(1)
    expect(report.flagged.map((e) => e.episode)).toEqual([1])
  })
  it('does not flag a short dropout under a second', () => {
    const ranked = rankQuality([episode(0), episode(1, (i) => i >= 100 && i < 120)], 30)
    expect(ranked.flatMap((e) => e.flags).some((f) => f.code === 'stuck')).toBe(false)
  })
  it('does not flag a coarse encoder that repeats a nonzero value (SO-101)', () => {
    const ranked = rankQuality([episode(0, undefined, true), episode(1, undefined, true)], 30)
    expect(ranked.flatMap((e) => e.flags).some((f) => f.code === 'stuck')).toBe(false)
  })
})
