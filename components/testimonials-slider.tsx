'use client'

import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react'
import { testimonials } from '@/lib/site'
import { cn } from '@/lib/utils'

export function TestimonialsSlider() {
  const [index, setIndex] = useState(0)
  const [direction, setDirection] = useState(1)
  const count = testimonials.length

  const go = useCallback(
    (dir: number) => {
      setDirection(dir)
      setIndex((prev) => (prev + dir + count) % count)
    },
    [count],
  )

  useEffect(() => {
    const timer = setInterval(() => go(1), 7000)
    return () => clearInterval(timer)
  }, [go])

  const active = testimonials[index]

  return (
    <div className="mx-auto max-w-3xl">
      <div className="relative min-h-[280px] overflow-hidden rounded-2xl border border-border bg-card p-8 sm:min-h-[260px] sm:p-12">
        <Quote className="absolute right-8 top-8 size-16 text-primary/10" />
        <AnimatePresence mode="wait" custom={direction}>
          <motion.blockquote
            key={index}
            custom={direction}
            initial={{ opacity: 0, x: direction * 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -40 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="relative flex h-full flex-col"
          >
            <div className="mb-5 flex items-center gap-1 text-primary">
              {Array.from({ length: active.rating }).map((_, i) => (
                <Star key={i} className="size-5 fill-current" />
              ))}
            </div>
            <p className="text-pretty text-lg leading-relaxed text-foreground sm:text-xl">
              &ldquo;{active.quote}&rdquo;
            </p>
            <footer className="mt-6 flex items-center gap-4">
              <span className="flex size-12 items-center justify-center rounded-full bg-primary font-heading text-lg font-bold text-primary-foreground">
                {active.name.charAt(0)}
              </span>
              <div>
                <p className="font-semibold text-foreground">{active.name}</p>
                <p className="text-sm text-muted-foreground">
                  {active.location}
                </p>
              </div>
            </footer>
          </motion.blockquote>
        </AnimatePresence>
      </div>

      <div className="mt-6 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label="Previous testimonial"
          className="inline-flex size-11 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
        >
          <ChevronLeft className="size-5" />
        </button>
        <div className="flex items-center gap-2">
          {testimonials.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Go to testimonial ${i + 1}`}
              onClick={() => {
                setDirection(i > index ? 1 : -1)
                setIndex(i)
              }}
              className={cn(
                'h-2 rounded-full transition-all',
                i === index
                  ? 'w-8 bg-primary'
                  : 'w-2 bg-border hover:bg-muted-foreground',
              )}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={() => go(1)}
          aria-label="Next testimonial"
          className="inline-flex size-11 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
        >
          <ChevronRight className="size-5" />
        </button>
      </div>
    </div>
  )
}
