import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Hero } from '@/components/home/hero'
import { Stats } from '@/components/home/stats'
import { AboutPreview } from '@/components/home/about-preview'
import { ServicesGrid } from '@/components/services-grid'
import { WhyChoose } from '@/components/why-choose'
import { GalleryGrid } from '@/components/gallery-grid'
import { ProcessSection } from '@/components/process-section'
import { TestimonialsSlider } from '@/components/testimonials-slider'
import { CtaSection } from '@/components/cta-section'
import { Reveal } from '@/components/reveal'

export default function HomePage() {
  return (
    <>
      <Hero />
      <Stats />
      <AboutPreview />

      {/* Services */}
      <section className="border-t border-border bg-card py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-primary">
              What We Do
            </p>
            <h2 className="text-balance text-3xl font-bold uppercase tracking-tight text-foreground sm:text-4xl">
              Premium Automotive Services
            </h2>
            <p className="mt-4 text-pretty text-muted-foreground">
              From routine maintenance to full custom builds, our skilled
              technicians handle it all with precision.
            </p>
          </Reveal>
          <div className="mt-14">
            <ServicesGrid limit={6} />
          </div>
          <div className="mt-10 text-center">
            <Link
              href="/services"
              className="group inline-flex items-center gap-2 rounded-md bg-primary px-7 py-4 text-sm font-semibold uppercase tracking-wide text-primary-foreground transition-colors hover:bg-primary/90"
            >
              View All Services
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      <WhyChoose />

      {/* Featured Work */}
      <section className="border-t border-border bg-card py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-primary">
              Featured Work
            </p>
            <h2 className="text-balance text-3xl font-bold uppercase tracking-tight text-foreground sm:text-4xl">
              Craftsmanship on Display
            </h2>
            <p className="mt-4 text-pretty text-muted-foreground">
              A look at some of our custom builds, restorations, and repair
              projects.
            </p>
          </Reveal>
          <div className="mt-14">
            <GalleryGrid limit={6} />
          </div>
          <div className="mt-10 text-center">
            <Link
              href="/gallery"
              className="group inline-flex items-center gap-2 rounded-md border border-border bg-background px-7 py-4 text-sm font-semibold uppercase tracking-wide text-foreground transition-colors hover:border-primary/50"
            >
              Explore The Gallery
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      <ProcessSection />

      {/* Testimonials */}
      <section className="bg-background py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto mb-14 max-w-2xl text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-primary">
              Customer Reviews
            </p>
            <h2 className="text-balance text-3xl font-bold uppercase tracking-tight text-foreground sm:text-4xl">
              What Our Customers Say
            </h2>
            <p className="mt-4 text-pretty text-muted-foreground">
              Honest work speaks for itself. Here&apos;s what our neighbors
              think.
            </p>
          </Reveal>
          <TestimonialsSlider />
        </div>
      </section>

      <CtaSection />
    </>
  )
}
