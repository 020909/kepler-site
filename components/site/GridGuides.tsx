/** Engineering-drawing column guides, used on two sections only (research §8.3). */
export function GridGuides() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 mx-auto hidden max-w-content grid-cols-4 px-10 lg:grid">
      {[0, 1, 2, 3].map((i) => <div key={i} className="border-l border-hairline last:border-r" />)}
    </div>
  )
}
