import type { Metadata } from 'next'
import { Star, Quote } from 'lucide-react'
import { PageBanner } from '@/components/page-banner'
import { TestimonialsSlider } from '@/components/testimonials-slider'
import { CtaSection } from '@/components/cta-section'
import { Reveal } from '@/components/reveal'
import { testimonials } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Testimonials — What Our Customers Say',
  description:
    'Read reviews from JBS Customs customers about our honest communication, professional workmanship, fair pricing, and high-quality repairs in Chaparral, NM.',
}

export default function TestimonialsPage() {
  return (
    <>
      <PageBanner
        breadcrumb="Testimonials"
        title="What Our Customers Say"
        subtitle="Our reputation is built on trust. Here's what our neighbors have to say about their experience with JBS Customs."
      />

      <section className="bg-background py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <TestimonialsSlider />
        </div>
      </section>

      <section className="border-t border-border bg-card py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto mb-14 max-w-2xl text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-primary">
              More Reviews
            </p>
            <h2 className="text-balance text-3xl font-bold uppercase tracking-tight text-foreground sm:text-4xl">
              Trusted by the Community
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((t, i) => (
              <Reveal key={t.name} delay={(i % 3) * 0.08}>
                <figure className="flex h-full flex-col rounded-xl border border-border bg-background p-7">
                  <Quote className="mb-4 size-8 text-primary/30" />
                  <div className="mb-4 flex items-center gap-1 text-primary">
                    {Array.from({ length: t.rating }).map((_, s) => (
                      <Star key={s} className="size-4 fill-current" />
                    ))}
                  </div>
                  <blockquote className="flex-1 text-pretty leading-relaxed text-muted-foreground">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-6 flex items-center gap-3 border-t border-border pt-5">
                    <span className="flex size-10 items-center justify-center rounded-full bg-primary font-heading font-bold text-primary-foreground">
                      {t.name.charAt(0)}
                    </span>
                    <div>
                      <p className="font-semibold text-foreground">{t.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {t.location}
                      </p>
                    </div>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  )
}
