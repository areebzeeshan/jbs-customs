import type { Metadata } from 'next'
import { PageBanner } from '@/components/page-banner'
import { LegalContent } from '@/components/legal-content'
import { site } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: `The terms and conditions for using ${site.name} services and website.`,
}

const sections = [
  {
    heading: 'Acceptance of Terms',
    body: [
      `By accessing this website or using the services of ${site.name}, you agree to these terms. If you do not agree, please do not use our website or services.`,
    ],
  },
  {
    heading: 'Estimates & Pricing',
    body: [
      'All quotes and estimates are provided in good faith based on the information available at the time. Final pricing may change if additional work or parts are required, and we will always discuss any changes with you before proceeding.',
    ],
  },
  {
    heading: 'Workmanship & Warranty',
    body: [
      'We stand behind our work. Specific warranty terms for parts and labor are provided in writing with your service order and vary by the type of work performed.',
    ],
  },
  {
    heading: 'Appointments',
    body: [
      'Submitting a form on this website is a request for service and does not confirm an appointment. Our team will contact you to confirm scheduling and availability.',
    ],
  },
  {
    heading: 'Contact Us',
    body: [
      `Questions about these terms? Contact us at ${site.email} or ${site.phone}.`,
    ],
  },
]

export default function TermsPage() {
  return (
    <>
      <PageBanner
        eyebrow="Legal"
        title="Terms of Service"
        description="The ground rules for working with our shop and using this site."
      />
      <LegalContent sections={sections} />
    </>
  )
}
