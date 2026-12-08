import { DocsNav } from '@/components/docs/DocsNav'
import { DocsSearch } from '@/components/docs/DocsSearch'

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto w-full max-w-bleed px-5 pt-24 md:px-10 md:pt-28">
      <div className="grid grid-cols-1 gap-10 [&>*]:min-w-0 lg:grid-cols-[220px_minmax(0,1fr)] xl:grid-cols-[220px_minmax(0,1fr)_200px]">
        <aside className="lg:sticky lg:top-24 lg:h-[calc(100dvh-7rem)] lg:overflow-y-auto">
          <DocsSearch />
          <DocsNav />
        </aside>
        {children}
      </div>
    </div>
  )
}
