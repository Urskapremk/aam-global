'use client'

import { useState, type FormEvent } from 'react'
import { Mail, Phone, MapPin, Check, MessageCircle } from 'lucide-react'
import { saveInboundMessage } from '@/app/actions/messages'
import { useCopy } from '@/components/site-copy-provider'

function digits(value: string) {
  return value.replace(/\D/g, '')
}

export function Contact() {
  const copy = useCopy()
  const [submitted, setSubmitted] = useState(false)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const phone = copy.t('contact.phone.value')
  const whatsapp = copy.t('contact.whatsapp.value')
  const email = copy.t('contact.email.value')
  const CONTACT_DETAILS = [
    {
      icon: Phone,
      label: copy.t('contact.phone.label'),
      value: phone,
      href: `tel:+${digits(phone)}`,
    },
    {
      icon: MessageCircle,
      label: copy.t('contact.whatsapp.label'),
      value: whatsapp,
      href: `https://wa.me/${digits(whatsapp)}`,
    },
    {
      icon: Mail,
      label: copy.t('contact.email.label'),
      value: email,
      href: `mailto:${email}`,
    },
    {
      icon: MapPin,
      label: copy.t('contact.base.label'),
      value: copy.t('contact.base.value'),
      href: undefined,
    },
  ]

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const name = String(data.get('name') || '')
    const email = String(data.get('email') || '')
    const service = String(data.get('service') || copy.t('contact.form.service.fishing'))
    const date = String(data.get('date') || '')
    const message = String(data.get('message') || '')

    setSending(true)
    setError(null)
    const res = await saveInboundMessage({
      source: 'contact',
      name,
      email,
      subject: `${service}${date ? ` — ${date}` : ''}`,
      body: message || '(no message)',
      meta: { service, date },
    })
    setSending(false)

    if (res.ok) {
      setSubmitted(true)
    } else {
      setError(res.error ?? copy.t('contact.form.error'))
    }
  }

  return (
    <section id="contact" className="bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
          {/* Left: intro + details */}
          <div>
            <p className="mb-4 flex items-center gap-3 text-sm uppercase tracking-[0.3em] text-accent">
              <span className="h-px w-10 bg-accent" />
              {copy.t('contact.eyebrow')}
            </p>
            <h2 className="text-balance font-serif text-4xl font-medium leading-tight text-foreground lg:text-5xl">
              {copy.t('contact.title')}
            </h2>
            <p className="mt-6 max-w-md text-pretty text-lg leading-relaxed text-muted-foreground">
              {copy.t('contact.subtitle')}
            </p>

            <div className="mt-12 space-y-6">
              {CONTACT_DETAILS.map((item) => (
                <div key={item.label} className="flex items-center gap-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-secondary text-primary">
                    <item.icon className="h-5 w-5" strokeWidth={1.5} />
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-wider text-muted-foreground">
                      {item.label}
                    </div>
                    {item.href ? (
                      <a
                        href={item.href}
                        target={item.href.startsWith('http') ? '_blank' : undefined}
                        rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                        className="text-base font-medium text-foreground transition-colors hover:text-accent"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <div className="text-base font-medium text-foreground">
                        {item.value}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: form */}
          <div className="rounded-3xl border border-border bg-card p-8 lg:p-10">
            {submitted ? (
              <div className="flex h-full flex-col items-center justify-center py-16 text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-accent/15 text-accent">
                  <Check className="h-7 w-7" strokeWidth={2} />
                </div>
                <h3 className="mt-6 font-serif text-2xl font-medium text-foreground">
                  {copy.t('contact.success.title')}
                </h3>
                <p className="mt-2 max-w-xs text-pretty text-muted-foreground">
                  {copy.t('contact.success.text')}
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label={copy.t('contact.form.name')} htmlFor="name" required>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder={copy.t('contact.form.namePlaceholder')}
                      className="input-base"
                    />
                  </Field>
                  <Field label={copy.t('contact.form.email')} htmlFor="email" required>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      inputMode="email"
                      placeholder={copy.t('contact.form.emailPlaceholder')}
                      className="input-base"
                    />
                  </Field>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label={copy.t('contact.form.service')} htmlFor="service">
                    <select id="service" name="service" className="input-base">
                      <option>{copy.t('contact.form.service.fishing')}</option>
                      <option>{copy.t('contact.form.service.charters')}</option>
                    </select>
                  </Field>
                  <Field label={copy.t('contact.form.date')} htmlFor="date">
                    <input
                      id="date"
                      name="date"
                      type="date"
                      className="input-base"
                    />
                  </Field>
                </div>

                <Field label={copy.t('contact.form.message')} htmlFor="message">
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    placeholder={copy.t('contact.form.messagePlaceholder')}
                    className="input-base resize-none"
                  />
                </Field>

                <button
                  type="submit"
                  disabled={sending}
                  className="mt-2 inline-flex items-center justify-center rounded-full bg-primary px-7 py-3.5 text-sm font-medium tracking-wide text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-60"
                >
                  {sending ? copy.t('contact.form.sending') : copy.t('contact.form.submit')}
                </button>
                {error && (
                  <p className="text-sm text-destructive" role="alert">
                    {error}
                  </p>
                )}
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

function Field({
  label,
  htmlFor,
  required,
  children,
}: {
  label: string
  htmlFor: string
  required?: boolean
  children: React.ReactNode
}) {
  return (
    <label htmlFor={htmlFor} className="flex flex-col gap-2">
      <span className="text-sm font-medium text-foreground">
        {label}
        {required ? (
          <span className="text-destructive" aria-hidden="true">
            {' '}
            *
          </span>
        ) : null}
      </span>
      {children}
    </label>
  )
}
