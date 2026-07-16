import { process } from '@/lib/site'
import { Reveal } from '@/components/reveal'

export function ProcessSection() {
  return (
    <section className="border-y border-border bg-card py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            How It Works
          </p>
          <h2 className="text-balance text-3xl font-bold uppercase tracking-tight text-foreground sm:text-4xl">
            Our Simple Process
          </h2>
          <p className="mt-4 text-pretty text-muted-foreground">
            From your first call to driving away confident, we keep it
            straightforward and honest.
          </p>
        </Reveal>

        <div className="relative mt-16">
          <div
            aria-hidden
            className="absolute left-0 right-0 top-8 hidden h-px bg-border lg:block"
          />
          <ol className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-5">
            {process.map((item, i) => (
              <Reveal key={item.step} delay={i * 0.1}>
                <li className="relative flex flex-col items-center text-center lg:items-start lg:text-left">
                  <span className="relative z-10 flex size-16 items-center justify-center rounded-full border-2 border-primary bg-background font-heading text-xl font-bold text-primary">
                    {item.step}
                  </span>
                  <h3 className="mt-5 text-lg font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
