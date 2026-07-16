import { Check } from 'lucide-react'
import { whyChoose } from '@/lib/site'
import { Reveal } from '@/components/reveal'

export function WhyChoose() {
  return (
    <section className="bg-background py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            The JBS Difference
          </p>
          <h2 className="text-balance text-3xl font-bold uppercase tracking-tight text-foreground sm:text-4xl">
            Why Choose JBS Customs
          </h2>
          <p className="mt-4 text-pretty text-muted-foreground">
            We&apos;ve earned our reputation one vehicle at a time. Here&apos;s
            what sets our shop apart.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {whyChoose.map((item, i) => (
            <Reveal key={item.title} delay={(i % 4) * 0.06}>
              <div className="flex h-full items-center gap-4 rounded-xl border border-border bg-card p-5 transition-colors hover:border-primary/50">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <Check className="size-5" />
                </span>
                <span className="font-medium text-foreground">
                  {item.title}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
