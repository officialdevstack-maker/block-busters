"use client"

import Image from "next/image"
import Link from "next/link"
import { Play } from "lucide-react"

import type { Movie } from "@/data/movies"
import { slugify } from "@/lib/slugify"

type ContinueWatchingProps = {
  movies: Movie[]
}

const progressValues = [68, 42, 81, 27]

export function ContinueWatching({ movies }: ContinueWatchingProps) {
  const watching = movies.slice(0, 4)
  if (watching.length === 0) return null

  return (
    <section aria-label="Continue watching">
      <h2 className="mx-auto max-w-[1600px] px-4 text-xl font-semibold tracking-tight">
        Continue watching
      </h2>
      <div className="mt-3 flex gap-3 overflow-x-auto px-4 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {watching.map((movie, index) => {
          const progress = progressValues[index] ?? 50

          return (
            <Link
              className="group relative aspect-video w-[260px] shrink-0 overflow-hidden rounded-md bg-zinc-900 outline-none focus-visible:ring-2 focus-visible:ring-brand sm:w-[300px]"
              href={`/title/${movie.slug ?? slugify(movie.title)}`}
              key={movie.title}
            >
              <Image alt="" className="object-cover" fill sizes="300px" src={movie.image} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
              <span className="absolute left-3 top-3 flex size-9 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur transition-colors group-hover:bg-brand group-hover:text-black">
                <Play aria-hidden="true" className="size-4 fill-current" />
              </span>
              <p className="absolute bottom-4 left-3 right-3 truncate text-sm font-semibold text-white">
                {movie.title}
              </p>
              <div className="absolute inset-x-0 bottom-0 h-1 bg-white/20">
                <div className="h-full bg-brand" style={{ width: `${progress}%` }} />
              </div>
            </Link>
          )
        })}
      </div>
    </section>
  )
}
