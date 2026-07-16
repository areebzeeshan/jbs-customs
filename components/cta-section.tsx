import Link from 'next/link'
import { Phone, CalendarCheck } from 'lucide-react'
import { site } from '@/lib/site'
import { Reveal } from '@/components/reveal'

export function CtaSection() {
  return (
    <section className="bg-background py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-border bg-secondary px-6 py-16 text-center sm:px-16">
            <div
              aria-hidden
              className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-primary/20 blur-3xl"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-primary/10 blur-3xl"
            />
            <div className="relative">
              <h2 className="mx-auto max-w-3xl text-balance text-3xl font-bold uppercase tracking-tight text-secondary-foreground sm:text-5xl">
                Ready to Get Your Vehicle Back on the Road?
              </h2>
              <p className="mx-auto mt-5 max-w-2xl text-pretty text-lg leading-relaxed text-secondary-foreground/80">
                Whether you need maintenance, repairs, or a custom automotive
                project, we&apos;re here to help.
              </p>
              <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <a
                  href={site.phoneHref}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-primary px-8 py-4 text-sm font-semibold uppercase tracking-wide text-primary-foreground transition-colors hover:bg-primary/90 sm:w-auto"
                >
                  <Phone className="size-4" />
                  Call Now
                </a>
                <Link
                  href="/contact"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-secondary-foreground/25 bg-transparent px-8 py-4 text-sm font-semibold uppercase tracking-wide text-secondary-foreground transition-colors hover:bg-secondary-foreground/10 sm:w-auto"
                >
                  <CalendarCheck className="size-4" />
                  Book an Appointment
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
