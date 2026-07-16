import type { Metadata } from 'next'
import { PageBanner } from '@/components/page-banner'
import { LegalContent } from '@/components/legal-content'
import { site } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: `How ${site.name} collects, uses, and protects your information.`,
}

const sections = [
  {
    heading: 'Overview',
    body: [
      `${site.name} ("we," "us," or "our") respects your privacy. This policy explains what information we collect when you use our website or contact us, and how we handle it.`,
    ],
  },
  {
    heading: 'Information We Collect',
    body: [
      'When you submit our contact or appointment form, we collect the details you provide, such as your name, phone number, email address, vehicle information, and message.',
      'We may also collect basic, non-identifying analytics about how visitors use our site to help us improve it.',
    ],
  },
  {
    heading: 'How We Use Your Information',
    body: [
      'We use the information you provide solely to respond to your inquiry, schedule service, and communicate with you about your vehicle. We do not sell your personal information to third parties.',
    ],
  },
  {
    heading: 'Data Retention',
    body: [
      'We keep customer records only as long as necessary to provide our services and comply with legal and accounting requirements.',
    ],
  },
  {
    heading: 'Contact Us',
    body: [
      `If you have questions about this policy, reach out to us at ${site.email} or ${site.phone}.`,
    ],
  },
]

export default function PrivacyPage() {
  return (
    <>
      <PageBanner
        eyebrow="Legal"
        title="Privacy Policy"
        description="Your trust matters to us. Here is how we handle your information."
      />
      <LegalContent sections={sections} />
    </>
  )
}
