import type { Metadata } from 'next'
import Image from 'next/image'
import { Heart, Award, Users, ShieldCheck } from 'lucide-react'
import { PageBanner } from '@/components/page-banner'
import { WhyChoose } from '@/components/why-choose'
import { CtaSection } from '@/components/cta-section'
import { Reveal } from '@/components/reveal'

export const metadata: Metadata = {
  title: 'About Us — Family-Owned Auto Repair in Chaparral, NM',
  description:
    'For over 50 years JBS Customs has served Chaparral, NM with honest work, expert craftsmanship, and exceptional customer service. Meet our family-owned auto repair shop.',
}

const values = [
  {
    icon: Heart,
    title: 'Family Values',
    description:
      'We treat every customer like family and every vehicle like our own.',
  },
  {
    icon: Award,
    title: 'Proven Experience',
    description:
      'Five decades of hands-on expertise across repair, restoration, and custom work.',
  },
  {
    icon: ShieldCheck,
    title: 'Honest Service',
    description:
      'Transparent estimates and straight answers — no upsells, no surprises.',
  },
  {
    icon: Users,
    title: 'Community First',
    description:
      'Proud to be a trusted local shop serving Chaparral and the surrounding area.',
  },
]

export default function AboutPage() {
  return (
    <>
      <PageBanner
        breadcrumb="About"
        title="Family-Owned. Trusted for Generations."
        subtitle="Get to know the people and the passion behind JBS Customs."
      />

      <section className="bg-background py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <Reveal>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border">
              <Image
                src="/images/about-shop.png"
                alt="JBS Customs mechanic beside a restored classic car in the workshop"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-primary">
              Our Story
            </p>
            <h2 className="text-balance text-3xl font-bold uppercase tracking-tight text-foreground sm:text-4xl">
              Welcome to JBS Customs
            </h2>
            <div className="mt-6 space-y-4 text-pretty leading-relaxed text-muted-foreground">
              <p>
                For over 50 years, we&apos;ve built our reputation on honest
                work, expert craftsmanship, and exceptional customer service.
                What started as a passion for cars has grown into a trusted name
                in Chaparral and beyond.
              </p>
              <p>
                Whether you need routine maintenance, major repairs, or custom
                automotive work, our experienced team is committed to delivering
                dependable results that exceed expectations.
              </p>
              <p>
                We invest in modern equipment and continuous training, but our
                foundation has never changed: treat people right and do quality
                work you can count on.
              </p>
              <p className="font-medium text-foreground">
                Every vehicle receives the same care and attention we&apos;d
                give our own.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-border bg-card py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-primary">
              What We Stand For
            </p>
            <h2 className="text-balance text-3xl font-bold uppercase tracking-tight text-foreground sm:text-4xl">
              Our Core Values
            </h2>
          </Reveal>
          <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, i) => (
              <Reveal key={value.title} delay={(i % 4) * 0.08}>
                <div className="h-full rounded-xl border border-border bg-background p-7 transition-colors hover:border-primary/50">
                  <div className="mb-5 flex size-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <value.icon className="size-6" />
                  </div>
                  <h3 className="mb-2 text-lg font-semibold text-foreground">
                    {value.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {value.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <WhyChoose />
      <CtaSection />
    </>
  )
}
