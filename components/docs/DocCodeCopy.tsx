'use client'

import { useEffect } from 'react'

/** One listener for every code block's Copy button in the rendered doc. */
export function DocCodeCopy() {
  useEffect(() => {
    const onClick = async (e: MouseEvent) => {
      const btn = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-copy]')
      if (!btn) return
      const text = btn.parentElement?.querySelector('pre')?.innerText ?? ''
      try {
        await navigator.clipboard.writeText(text.replace(/\n$/, ''))
        btn.textContent = 'Copied'
      } catch {
        btn.textContent = 'Press ⌘C'
      }
      window.setTimeout(() => { btn.textContent = 'Copy' }, 1600)
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])
  return null
}
