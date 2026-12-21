'use client'

import { useState, type FormEvent } from 'react'
import { X, Check, Compass } from 'lucide-react'
import { saveInboundMessage } from '@/app/actions/messages'
import { useCopy } from '@/components/site-copy-provider'

export function ExcursionInquiry({ title }: { title: string }) {
  const copy = useCopy()
  const [open, setOpen] = useState(false)
  const [sending, setSending] = useState(false)
  const [done, setDone] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const name = String(data.get('name') || '')
    const email = String(data.get('email') || '')
    const phone = String(data.get('phone') || '')
    const date = String(data.get('date') || '')
    const people = String(data.get('people') || '')
    const message = String(data.get('message') || '')

    setSending(true)
    setError(null)
    const res = await saveInboundMessage({
      source: 'excursion',
      name,
      email,
      phone,
      subject: `Excursion enquiry: ${title}`,
      body:
        `Excursion: ${title}\n` +
        `Preferred date: ${date || '—'}\n` +
        `People: ${people || '—'}\n\n` +
        (message || '(no message)'),
      meta: { excursion: title, date, people },
    })
    setSending(false)
    if (res.ok) setDone(true)
    else setError(res.error ?? copy.t('excursions.form.error'))
  }

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="mt-4 inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
      >
        <Compass className="h-4 w-4" strokeWidth={1.5} />
        {copy.t('excursions.enquire')}
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
          onClick={() => setOpen(false)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl border border-border bg-card p-6 lg:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setOpen(false)}
              aria-label={copy.t('excursions.close')}
              className="absolute right-4 top-4 text-muted-foreground transition-colors hover:text-foreground"
            >
              <X className="h-5 w-5" strokeWidth={1.5} />
            </button>

            {done ? (
              <div className="flex flex-col items-center py-8 text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-accent/15 text-accent">
                  <Check className="h-7 w-7" strokeWidth={2} />
                </div>
                <h3 className="mt-5 font-serif text-2xl text-foreground">
                  {copy.t('excursions.success.title')}
                </h3>
                <p className="mt-2 text-pretty text-sm text-muted-foreground">
                  {copy.fill('excursions.success.text', { title })}
                </p>
              </div>
            ) : (
              <>
                <p className="text-sm uppercase tracking-[0.2em] text-accent">
                  {copy.t('excursions.form.eyebrow')}
                </p>
                <h3 className="mt-1 font-serif text-2xl text-foreground">
                  {title}
                </h3>
                <form onSubmit={handleSubmit} className="mt-5 flex flex-col gap-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <input
                      name="name"
                      required
                      autoComplete="name"
                      placeholder={copy.t('excursions.form.name')}
                      className="input"
                    />
                    <input
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      inputMode="email"
                      placeholder={copy.t('excursions.form.email')}
                      className="input"
                    />
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <input name="phone" placeholder={copy.t('excursions.form.phone')} className="input" />
                    <input name="people" type="number" min={1} placeholder={copy.t('excursions.form.people')} className="input" />
                  </div>
                  <input name="date" type="date" className="input" aria-label={copy.t('excursions.form.date')} />
                  <textarea
                    name="message"
                    rows={3}
                    placeholder={copy.t('excursions.form.message')}
                    className="input resize-none"
                  />
                  <button
                    type="submit"
                    disabled={sending}
                    className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-60"
                  >
                    {sending ? copy.t('excursions.form.sending') : copy.t('excursions.form.submit')}
                  </button>
                  {error && (
                    <p className="text-sm text-destructive" role="alert">
                      {error}
                    </p>
                  )}
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </>
  )
}
