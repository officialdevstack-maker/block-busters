"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { AnimatePresence, motion } from "framer-motion"
import { Play, Plus, Star } from "lucide-react"

import { Button } from "@/components/ui/button"
import type { Movie } from "@/data/movies"
import { slugify } from "@/lib/slugify"

export function Hero({ movies }: { movies: Movie[] }) {
  const items = movies.slice(0, 5)
  const [index, setIndex] = React.useState(0)

  React.useEffect(() => {
    if (items.length < 2) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const id = window.setInterval(
      () => setIndex((current) => (current + 1) % items.length),
      8000,
    )
    return () => window.clearInterval(id)
  }, [items.length])

  const movie = items[index]
  if (!movie) return null
  const href = `/title/${movie.slug ?? slugify(movie.title)}`

  return (
    <section
      aria-label="Featured"
      className="relative -mt-14 h-[78svh] min-h-[480px] max-h-[820px] w-full overflow-hidden bg-black"
    >
      <AnimatePresence>
        <motion.div
          key={movie.title}
          animate={{ opacity: 1 }}
          className="absolute inset-0"
          exit={{ opacity: 0 }}
          initial={{ opacity: 0 }}
          transition={{ duration: 0.9 }}
        >
          <Image
            alt=""
            className="object-cover"
            fill
            priority
            sizes="100vw"
            src={movie.image}
          />
        </motion.div>
      </AnimatePresence>

      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/30 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-background via-background/60 to-transparent" />

      <div className="absolute inset-x-0 bottom-0 mx-auto max-w-7xl px-4 pb-24 sm:pb-28">
        <motion.div
          key={`copy-${movie.title}`}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-xl"
          initial={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.5, delay: 0.25 }}
        >
          <h1 className="font-heading text-4xl font-semibold leading-[1.02] tracking-tight text-white sm:text-6xl">
            {movie.title}
          </h1>
          <p className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-white/80">
            <span className="flex items-center gap-1 font-semibold text-brand">
              <Star aria-hidden="true" className="size-4 fill-current" />
              {movie.rating}
            </span>
            <span>{movie.year}</span>
            <span>{movie.duration}</span>
            <span>{movie.genre}</span>
          </p>
          <p className="mt-3 line-clamp-3 text-base leading-relaxed text-white/75">
            {movie.description ?? `A ${movie.genre.toLowerCase()} ${movie.type} from ${movie.year}.`}
          </p>
          <div className="mt-6 flex items-center gap-3">
            <Button
              className="h-12 rounded-md bg-brand px-7 text-base font-semibold normal-case tracking-normal text-black hover:bg-brand/90"
              nativeButton={false}
              render={<Link href={href} />}
            >
              <Play aria-hidden="true" className="size-5 fill-current" />
              Play
            </Button>
            <Button
              className="h-12 rounded-md border-white/25 bg-white/10 px-6 text-base normal-case tracking-normal text-white backdrop-blur hover:bg-white/20"
              variant="outline"
            >
              <Plus aria-hidden="true" className="size-5" />
              My list
            </Button>
          </div>
        </motion.div>
      </div>

      {items.length > 1 && (
        <div
          aria-label="Choose featured title"
          className="absolute bottom-24 right-4 flex gap-2 sm:right-8 sm:bottom-28"
          role="tablist"
        >
          {items.map((item, i) => (
            <button
              aria-label={item.title}
              aria-selected={i === index}
              className={`h-1 rounded-full transition-all ${i === index ? "w-8 bg-brand" : "w-4 bg-white/40 hover:bg-white/70"}`}
              key={item.title}
              onClick={() => setIndex(i)}
              role="tab"
              type="button"
            />
          ))}
        </div>
      )}
    </section>
  )
}
