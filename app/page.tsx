import { connection } from 'next/server'
import { Suspense } from 'react'
import { AppBanner } from '@/components/app-banner'
import { ContinueWatching } from '@/components/continue-watching'
import { FranchiseRow } from '@/components/franchise-row'
import { Hero } from '@/components/hero'
import { MediaRow } from '@/components/media-row'
import { SiteHeader } from '@/components/site-header'
import { getAllTitles } from '@/lib/titles'
import { franchises } from '@/data/franchises'
import Link from 'next/link'

async function HomeCatalog() {
  await connection()
  const movies = await getAllTitles()
  const rotate = <T,>(list: T[], by: number) => [
    ...list.slice(by % (list.length || 1)),
    ...list.slice(0, by % (list.length || 1)),
  ]

  if (movies.length === 0) {
    return (
      <main className="px-6 py-24 text-center text-muted-foreground">
        No titles are available yet.
      </main>
    )
  }

  return (
    <main>
      <Hero movies={movies} />
      <div className="relative z-10 -mt-16 space-y-10 pb-16 sm:-mt-20">
        <ContinueWatching movies={movies} />
        <MediaRow title="Trending now" movies={[...movies].reverse()} />
        <MediaRow title="New releases" movies={rotate(movies, 1)} />
        <MediaRow title="Picked for you" movies={rotate(movies, 2)} />
        <div className="mx-auto max-w-7xl px-4">
          <FranchiseRow franchises={franchises} />
        </div>
        <MediaRow title="Nollywood" movies={rotate(movies, 1)} />
        <MediaRow title="Popular series" movies={movies.filter((m) => m.type === 'series')} />
        <div className="mx-auto max-w-7xl px-4">
          <AppBanner />
        </div>
      </div>
    </main>
  )
}

export default function Page() {
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <Suspense fallback={<main className="px-6 py-24 text-center text-muted-foreground">Loading titles…</main>}>
        <HomeCatalog />
      </Suspense>
      <footer className="border-t border-border px-6 py-5">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 text-sm text-muted-foreground">
          <p>© 2026 Block Busters</p>
          <nav aria-label="Footer navigation" className="flex items-center gap-5">
            <Link className="transition-colors hover:text-foreground" href="/about">
              About
            </Link>
            <Link className="transition-colors hover:text-foreground" href="/privacy">
              Privacy
            </Link>
            <Link className="transition-colors hover:text-foreground" href="/support">
              Support
            </Link>
          </nav>
        </div>
      </footer>
    </div>
  )
}
