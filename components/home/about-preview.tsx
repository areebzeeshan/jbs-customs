import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Wrench } from 'lucide-react'
import { Reveal } from '@/components/reveal'

export function AboutPreview() {
  return (
    <section className="bg-background py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <Reveal className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-border sm:aspect-[4/3] lg:aspect-[4/5]">
            <Image
              src="/images/about-shop.png"
              alt="Experienced JBS Customs mechanic beside a restored classic car"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -right-2 flex items-center gap-4 rounded-xl border border-border bg-card p-5 shadow-lg sm:-right-6">
            <span className="flex size-12 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Wrench className="size-6" />
            </span>
            <div className="leading-tight">
              <p className="font-heading text-2xl font-bold text-foreground">
                50+ Years
              </p>
              <p className="text-sm text-muted-foreground">
                Of trusted service
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            About JBS Customs
          </p>
          <h2 className="text-balance text-3xl font-bold uppercase tracking-tight text-foreground sm:text-4xl">
            Family-Owned. Trusted for Generations.
          </h2>
          <div className="mt-6 space-y-4 text-pretty leading-relaxed text-muted-foreground">
            <p>
              Welcome to JBS Customs. For over 50 years, we&apos;ve built our
              reputation on honest work, expert craftsmanship, and exceptional
              customer service.
            </p>
            <p>
              Whether you need routine maintenance, major repairs, or custom
              automotive work, our experienced team is committed to delivering
              dependable results that exceed expectations.
            </p>
            <p className="font-medium text-foreground">
              Every vehicle receives the same care and attention we&apos;d give
              our own.
            </p>
          </div>
          <Link
            href="/about"
            className="group mt-8 inline-flex items-center gap-2 rounded-md border border-border bg-card px-6 py-3.5 text-sm font-semibold uppercase tracking-wide text-foreground transition-colors hover:border-primary/50"
          >
            Learn More About Us
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
