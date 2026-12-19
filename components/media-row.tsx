"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { ChevronLeft, ChevronRight, Play, Star } from "lucide-react"

import type { Movie } from "@/data/movies"
import { slugify } from "@/lib/slugify"

type MediaRowProps = {
  title: string
  eyebrow?: string
  movies: Movie[]
}

export function MediaRow({ title, movies }: MediaRowProps) {
  const rowRef = React.useRef<HTMLDivElement>(null)

  const scrollRow = (direction: 1 | -1) =>
    rowRef.current?.scrollBy({ left: direction * 640, behavior: "smooth" })

  return (
    <section className="group/row" aria-label={title}>
      <div className="mx-auto flex max-w-[1600px] items-baseline justify-between px-4">
        <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
        <Link
          className="text-sm text-muted-foreground transition-colors hover:text-brand"
          href={`/browse?collection=${slugify(title)}`}
        >
          See all
        </Link>
      </div>

      <div className="relative mt-3">
        <button
          aria-label={`Scroll ${title} left`}
          className="absolute inset-y-0 left-0 z-10 hidden w-12 items-center justify-center bg-gradient-to-r from-background to-transparent opacity-0 transition-opacity group-hover/row:opacity-100 lg:flex"
          onClick={() => scrollRow(-1)}
          type="button"
        >
          <ChevronLeft aria-hidden="true" className="size-8" />
        </button>
        <button
          aria-label={`Scroll ${title} right`}
          className="absolute inset-y-0 right-0 z-10 hidden w-12 items-center justify-center bg-gradient-to-l from-background to-transparent opacity-0 transition-opacity group-hover/row:opacity-100 lg:flex"
          onClick={() => scrollRow(1)}
          type="button"
        >
          <ChevronRight aria-hidden="true" className="size-8" />
        </button>

        <div
          ref={rowRef}
          className="flex snap-x gap-2 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:gap-3 [&::-webkit-scrollbar]:hidden"
        >
        {movies.map((movie) => (
          <Link
            className="group/card relative aspect-[2/3] w-[130px] shrink-0 snap-start overflow-hidden rounded-md bg-zinc-900 outline-none transition-transform duration-300 hover:z-[5] hover:scale-105 focus-visible:ring-2 focus-visible:ring-brand sm:w-[160px] lg:w-[190px]"
            href={`/title/${movie.slug ?? slugify(movie.title)}`}
            key={movie.title}
          >
            <Image
              alt={`${movie.title} poster`}
              className="object-cover"
              fill
              sizes="(max-width: 640px) 130px, (max-width: 1024px) 160px, 190px"
              src={movie.image}
            />
            <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black via-black/40 to-transparent p-3 opacity-0 transition-opacity group-hover/card:opacity-100 group-focus-visible/card:opacity-100">
              <span className="mb-2 flex size-9 items-center justify-center rounded-full bg-brand text-black">
                <Play aria-hidden="true" className="size-4 fill-current" />
              </span>
              <p className="line-clamp-2 text-sm font-semibold text-white">{movie.title}</p>
              <p className="mt-0.5 flex items-center gap-2 text-xs text-white/70">
                <span className="flex items-center gap-1 text-brand">
                  <Star aria-hidden="true" className="size-3 fill-current" />
                  {movie.rating}
                </span>
                {movie.year}
              </p>
            </div>
          </Link>
        ))}
        </div>
      </div>
    </section>
  )
}
