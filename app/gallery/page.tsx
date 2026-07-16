import type { Metadata } from 'next'
import { PageBanner } from '@/components/page-banner'
import { GalleryGrid } from '@/components/gallery-grid'
import { CtaSection } from '@/components/cta-section'

export const metadata: Metadata = {
  title: 'Gallery — Custom Builds, Restorations & Repair Projects',
  description:
    'Browse featured work from JBS Customs: custom builds, classic restorations, performance vehicles, repair projects, and before & after transformations.',
}

export default function GalleryPage() {
  return (
    <>
      <PageBanner
        breadcrumb="Gallery"
        title="Our Featured Work"
        subtitle="A showcase of the craftsmanship, precision, and passion we bring to every project. Click any image to take a closer look."
      />

      <section className="bg-background py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GalleryGrid />
        </div>
      </section>

      <CtaSection />
    </>
  )
}
