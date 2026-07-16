import { Reveal } from '@/components/reveal'

const stats = [
  { value: '50+', label: 'Years of Experience' },
  { value: '10k+', label: 'Vehicles Serviced' },
  { value: '100%', label: 'Family-Owned' },
  { value: '5.0', label: 'Average Rating' },
]

export function Stats() {
  return (
    <section className="border-b border-border bg-card">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
        {stats.map((stat, i) => (
          <Reveal key={stat.label} delay={i * 0.08}>
            <div className="flex flex-col items-center py-10 text-center">
              <span className="font-heading text-4xl font-bold text-primary sm:text-5xl">
                {stat.value}
              </span>
              <span className="mt-2 text-sm uppercase tracking-wider text-muted-foreground">
                {stat.label}
              </span>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
