import type { Metadata } from 'next'
import { Phone, Mail, MapPin, Clock } from 'lucide-react'
import { PageBanner } from '@/components/page-banner'
import { ContactForm } from '@/components/contact-form'
import { FacebookIcon } from '@/components/icons'
import { Reveal } from '@/components/reveal'
import { site } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Contact — Schedule Service at JBS Customs in Chaparral, NM',
  description:
    'Contact JBS Customs at 776 Hermosa Dr, Chaparral, NM 88081. Call (915) 588-3598 or email jr@jbscustoms.com to schedule auto repair, maintenance, or custom work.',
}

const hours = [
  { day: 'Monday – Friday', time: '8:00 AM – 6:00 PM' },
  { day: 'Saturday', time: '9:00 AM – 2:00 PM' },
  { day: 'Sunday', time: 'Closed' },
]

export default function ContactPage() {
  return (
    <>
      <PageBanner
        breadcrumb="Contact"
        title="Get in Touch"
        subtitle="Ready to schedule service or have a question about a custom project? We're here to help."
      />

      <section className="bg-background py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
            {/* Info */}
            <Reveal>
              <div className="space-y-6">
                <div>
                  <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-primary">
                    Contact Information
                  </p>
                  <h2 className="text-balance text-3xl font-bold uppercase tracking-tight text-foreground">
                    JBS Customs
                  </h2>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <InfoCard
                    icon={<MapPin className="size-5" />}
                    label="Visit Us"
                  >
                    <address className="not-italic">
                      {site.address.line1}
                      <br />
                      {site.address.line2}
                    </address>
                  </InfoCard>
                  <InfoCard icon={<Phone className="size-5" />} label="Call Us">
                    <a
                      href={site.phoneHref}
                      className="transition-colors hover:text-primary"
                    >
                      {site.phone}
                    </a>
                  </InfoCard>
                  <InfoCard icon={<Mail className="size-5" />} label="Email Us">
                    <a
                      href={site.emailHref}
                      className="break-all transition-colors hover:text-primary"
                    >
                      {site.email}
                    </a>
                  </InfoCard>
                  <InfoCard
                    icon={<FacebookIcon className="size-5" />}
                    label="Follow Us"
                  >
                    <a
                      href={site.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-colors hover:text-primary"
                    >
                      @Jessebodyshop
                    </a>
                  </InfoCard>
                </div>

                {/* Hours */}
                <div className="rounded-xl border border-border bg-card p-6">
                  <div className="mb-4 flex items-center gap-3">
                    <span className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Clock className="size-5" />
                    </span>
                    <h3 className="text-lg font-semibold text-foreground">
                      Business Hours
                    </h3>
                  </div>
                  <ul className="divide-y divide-border">
                    {hours.map((h) => (
                      <li
                        key={h.day}
                        className="flex items-center justify-between py-2.5 text-sm"
                      >
                        <span className="text-muted-foreground">{h.day}</span>
                        <span className="font-medium text-foreground">
                          {h.time}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Quick actions */}
                <div className="flex flex-col gap-3 sm:flex-row">
                  <a
                    href={site.phoneHref}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-md bg-primary px-6 py-3.5 text-sm font-semibold uppercase tracking-wide text-primary-foreground transition-colors hover:bg-primary/90"
                  >
                    <Phone className="size-4" />
                    Click to Call
                  </a>
                  <a
                    href={site.emailHref}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-md border border-border bg-card px-6 py-3.5 text-sm font-semibold uppercase tracking-wide text-foreground transition-colors hover:border-primary/50"
                  >
                    <Mail className="size-4" />
                    Email Us
                  </a>
                </div>
              </div>
            </Reveal>

            {/* Form */}
            <Reveal delay={0.15}>
              <ContactForm />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="border-t border-border">
        <h2 className="sr-only">Our location on the map</h2>
        <div className="relative h-[420px] w-full">
          <iframe
            title="JBS Customs location map"
            src="https://www.google.com/maps?q=776+Hermosa+Dr,+Chaparral,+NM+88081&output=embed"
            className="absolute inset-0 h-full w-full grayscale-[30%]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </section>
    </>
  )
}

function InfoCard({
  icon,
  label,
  children,
}: {
  icon: React.ReactNode
  label: string
  children: React.ReactNode
}) {
  return (
    <div className="rounded-xl border border-border bg-card p-6">
      <span className="mb-4 flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
        {icon}
      </span>
      <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        {label}
      </p>
      <div className="mt-1 text-foreground">{children}</div>
    </div>
  )
}
