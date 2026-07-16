import type { Metadata } from 'next'
import { PageBanner } from '@/components/page-banner'
import { ServicesGrid } from '@/components/services-grid'
import { ProcessSection } from '@/components/process-section'
import { CtaSection } from '@/components/cta-section'

export const metadata: Metadata = {
  title: 'Automotive Services — Repair, Restoration & Custom Builds',
  description:
    'Full-service auto repair in Chaparral, NM: brake service, engine diagnostics, suspension & steering, electrical repair, oil changes, performance upgrades, restoration and custom builds.',
}

export default function ServicesPage() {
  return (
    <>
      <PageBanner
        breadcrumb="Services"
        title="Premium Automotive Services"
        subtitle="From routine maintenance to full custom builds, our skilled technicians deliver dependable, high-quality work on every job."
      />

      <section className="bg-background py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ServicesGrid />
        </div>
      </section>

      <ProcessSection />
      <CtaSection />
    </>
  )
}
