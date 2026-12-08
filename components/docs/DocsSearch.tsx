'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { SearchIcon } from 'lucide-react'
import { CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command'

type Entry = { href: string; title: string; headings: { text: string; id: string }[]; text: string }

/** ⌘K search over the published docs. The index is a static JSON built from the same Markdown. */
export function DocsSearch() {
  const [open, setOpen] = useState(false)
  const [index, setIndex] = useState<Entry[] | null>(null)
  const router = useRouter()

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setOpen((o) => !o)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    if (open && !index) fetch('/docs/search.json').then((r) => r.json()).then(setIndex).catch(() => setIndex([]))
  }, [open, index])

  const go = (href: string) => {
    setOpen(false)
    router.push(href)
  }

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className="flex h-9 w-full items-center gap-2 rounded-full border border-hairline-strong px-3.5 text-[13px] text-mute transition-colors duration-[140ms] hover:text-ink">
        <SearchIcon className="size-3.5" aria-hidden />
        Search docs
        <kbd className="ml-auto font-mono text-[11px] text-mute">⌘K</kbd>
      </button>
      <CommandDialog open={open} onOpenChange={setOpen} title="Search docs" description="Search the Kepler docs">
        <CommandInput placeholder="Search the docs" />
        <CommandList>
          <CommandEmpty>{index ? 'Nothing in the docs matches that.' : 'Loading the index…'}</CommandEmpty>
          {index?.map((d) => (
            <CommandGroup key={d.href} heading={d.title}>
              <CommandItem value={`${d.title} ${d.text}`} onSelect={() => go(d.href)}>{d.title}</CommandItem>
              {d.headings.map((h) => (
                <CommandItem key={h.id} value={`${d.title} ${h.text}`} onSelect={() => go(`${d.href}#${h.id}`)} className="pl-6 text-mute">
                  {h.text}
                </CommandItem>
              ))}
            </CommandGroup>
          ))}
        </CommandList>
      </CommandDialog>
    </>
  )
}
