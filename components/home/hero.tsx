'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Phone, ArrowRight, Star } from 'lucide-react'
import { site } from '@/lib/site'

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] },
  }),
}

export function Hero() {
  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden">
      <Image
        src="/images/hero-workshop.png"
        alt="JBS Customs premium automotive workshop with a classic car"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/30" />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/40" />

      <div className="relative mx-auto w-full max-w-7xl px-4 py-32 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <motion.div
            custom={0}
            initial="hidden"
            animate="show"
            variants={fadeUp}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground backdrop-blur"
          >
            <span className="flex items-center gap-0.5 text-primary">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="size-3 fill-current" />
              ))}
            </span>
            {site.tagline}
          </motion.div>

          <motion.h1
            custom={1}
            initial="hidden"
            animate="show"
            variants={fadeUp}
            className="text-balance text-shadow-hero text-4xl font-bold uppercase leading-[1.05] tracking-tight text-foreground sm:text-6xl lg:text-7xl"
          >
            Automotive Repair &amp; Custom Builds{' '}
            <span className="text-primary">You Can Trust</span>
          </motion.h1>

          <motion.p
            custom={2}
            initial="hidden"
            animate="show"
            variants={fadeUp}
            className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground"
          >
            Family-owned and operated with over 50 years of experience, JBS
            Customs provides expert automotive repair, maintenance, restoration,
            and custom services with unmatched craftsmanship and attention to
            detail.
          </motion.p>

          <motion.div
            custom={3}
            initial="hidden"
            animate="show"
            variants={fadeUp}
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <Link
              href="/contact"
              className="group inline-flex items-center justify-center gap-2 rounded-md bg-primary px-7 py-4 text-sm font-semibold uppercase tracking-wide text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Schedule Service
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-border bg-card/50 px-7 py-4 text-sm font-semibold uppercase tracking-wide text-foreground backdrop-blur transition-colors hover:bg-card"
            >
              View Services
            </Link>
          </motion.div>

          <motion.a
            custom={4}
            initial="hidden"
            animate="show"
            variants={fadeUp}
            href={site.phoneHref}
            className="mt-8 inline-flex items-center gap-3 text-foreground"
          >
            <span className="flex size-11 items-center justify-center rounded-full border border-primary/40 bg-primary/10 text-primary">
              <Phone className="size-5" />
            </span>
            <span className="flex flex-col leading-tight">
              <span className="text-xs uppercase tracking-widest text-muted-foreground">
                Call us today
              </span>
              <span className="text-xl font-semibold">{site.phone}</span>
            </span>
          </motion.a>
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-muted-foreground lg:flex">
        <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8 }}
          className="h-8 w-px bg-gradient-to-b from-primary to-transparent"
        />
      </div>
    </section>
  )
}
