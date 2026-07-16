'use client'

import { useState } from 'react'
import { Send, CheckCircle2 } from 'lucide-react'
import { services } from '@/lib/site'

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="flex h-full min-h-[420px] flex-col items-center justify-center rounded-2xl border border-border bg-card p-10 text-center">
        <span className="mb-5 flex size-16 items-center justify-center rounded-full bg-primary/10 text-primary">
          <CheckCircle2 className="size-8" />
        </span>
        <h3 className="text-2xl font-semibold text-foreground">
          Thank You!
        </h3>
        <p className="mt-3 max-w-sm text-pretty text-muted-foreground">
          Your request has been received. Our team will reach out shortly to
          confirm your appointment. For urgent needs, please call us directly.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-6 rounded-md border border-border px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-primary/50"
        >
          Send Another Message
        </button>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-border bg-card p-7 sm:p-9"
    >
      <h2 className="text-2xl font-semibold text-foreground">
        Request an Appointment
      </h2>
      <p className="mt-2 text-sm text-muted-foreground">
        Fill out the form and we&apos;ll get back to you as soon as possible.
      </p>

      <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field label="Full Name" htmlFor="name">
          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            className="form-input"
            placeholder="John Doe"
          />
        </Field>
        <Field label="Phone" htmlFor="phone">
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            className="form-input"
            placeholder="(915) 555-0123"
          />
        </Field>
        <Field label="Email" htmlFor="email" className="sm:col-span-2">
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className="form-input"
            placeholder="you@example.com"
          />
        </Field>
        <Field label="Service Needed" htmlFor="service" className="sm:col-span-2">
          <select id="service" name="service" className="form-input" defaultValue="">
            <option value="" disabled>
              Select a service
            </option>
            {services.map((s) => (
              <option key={s.title} value={s.title}>
                {s.title}
              </option>
            ))}
            <option value="Other">Other / Not Sure</option>
          </select>
        </Field>
        <Field label="Message" htmlFor="message" className="sm:col-span-2">
          <textarea
            id="message"
            name="message"
            rows={4}
            className="form-input resize-none"
            placeholder="Tell us about your vehicle and what you need..."
          />
        </Field>
      </div>

      <button
        type="submit"
        className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-md bg-primary px-6 py-4 text-sm font-semibold uppercase tracking-wide text-primary-foreground transition-colors hover:bg-primary/90 sm:w-auto"
      >
        <Send className="size-4" />
        Send Request
      </button>

      <style jsx>{`
        :global(.form-input) {
          width: 100%;
          border-radius: 0.5rem;
          border: 1px solid var(--border);
          background: var(--background);
          color: var(--foreground);
          padding: 0.75rem 0.9rem;
          font-size: 0.9rem;
          outline: none;
          transition: border-color 0.15s ease, box-shadow 0.15s ease;
        }
        :global(.form-input:focus) {
          border-color: var(--ring);
          box-shadow: 0 0 0 3px color-mix(in oklch, var(--ring) 25%, transparent);
        }
        :global(.form-input::placeholder) {
          color: var(--muted-foreground);
        }
      `}</style>
    </form>
  )
}

function Field({
  label,
  htmlFor,
  className,
  children,
}: {
  label: string
  htmlFor: string
  className?: string
  children: React.ReactNode
}) {
  return (
    <div className={className}>
      <label
        htmlFor={htmlFor}
        className="mb-1.5 block text-sm font-medium text-foreground"
      >
        {label}
      </label>
      {children}
    </div>
  )
}
