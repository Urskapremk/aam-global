import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { Contact } from '@/components/contact'
import { BoatBooking } from '@/components/boats/boat-booking'
import { TransferRequest } from '@/components/boats/transfer-request'
import { BUSINESSES, getBusiness } from '@/lib/businesses'
import { getSiteCopy } from '@/lib/site-copy'
import { applyBusiness, copyValue } from '@/lib/site-content'

const business = getBusiness('boats')!

export async function generateMetadata(): Promise<Metadata> {
  const copy = await getSiteCopy()
  const current = applyBusiness(business, copy)
  return {
    title: { absolute: `${current.fullName} — ${current.eyebrow}` },
    description: current.description,
  }
}

export default async function BoatsPage() {
  const copy = await getSiteCopy()
  const current = applyBusiness(business, copy)
  const others = BUSINESSES.filter((b) => b.slug !== business.slug).map((b) =>
    applyBusiness(b, copy),
  )

  return (
    <>
      <SiteHeader />
      <main>
        {/* Hero */}
        <section className="relative min-h-[70vh] overflow-hidden">
          <div className="absolute inset-0">
            <img
              src={
                current.heroImage ??
                `/placeholder.svg?height=1400&width=2200&query=${encodeURIComponent(current.heroAlt)}`
              }
              alt={current.heroAlt}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-primary/75 via-primary/45 to-primary/85" />
          </div>

          <div className="relative mx-auto flex min-h-[70vh] max-w-7xl flex-col justify-center px-6 pb-16 pt-32 lg:px-10">
            <nav className="mb-6 flex items-center gap-2 text-sm text-background/70">
              <Link href="/" className="transition-colors hover:text-background">
                {copyValue(copy, 'nav.brand')}
              </Link>
              <span aria-hidden>/</span>
              <span className="text-background">{current.name}</span>
            </nav>

            <p className="mb-5 flex items-center gap-3 text-sm uppercase tracking-[0.3em] text-background/70">
              <current.icon className="h-5 w-5" strokeWidth={1.5} />
              {current.eyebrow}
            </p>
            <h1 className="max-w-4xl text-balance font-serif text-5xl font-medium leading-[1.05] text-background sm:text-6xl lg:text-7xl">
              {current.tagline}
            </h1>
            <p className="mt-8 max-w-xl text-pretty text-lg leading-relaxed text-background/85">
              {current.description}
            </p>

            <div className="mt-10">
              <a
                href="#booking"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-background px-7 py-3.5 text-sm font-medium tracking-wide text-primary transition-all hover:bg-background/90"
              >
                {current.ctaLabel}
              </a>
            </div>
          </div>
        </section>

        {/* Booking system: boats + availability calendar + request form */}
        <BoatBooking />

        {/* Island transfers: route price list + request form (Odyssey II) */}
        <TransferRequest />

        {/* Meet our captain */}
        <section className="bg-background py-24 lg:py-32">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            {/* Intro: portrait + lead */}
            <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
              <div className="overflow-hidden rounded-3xl border border-border">
                <img
                  src={copyValue(copy, 'boats.captain.image')}
                  alt={copyValue(copy, 'boats.captain.imageAlt')}
                  className="aspect-[4/5] h-full w-full object-cover"
                />
              </div>

              <div>
                <p className="mb-4 flex items-center gap-3 text-sm uppercase tracking-[0.3em] text-accent">
                  <span className="h-px w-10 bg-accent" />
                  {copyValue(copy, 'boats.captain.eyebrow')}
                </p>
                <h2 className="text-balance font-serif text-4xl font-medium leading-tight text-foreground lg:text-5xl">
                  {copyValue(copy, 'boats.captain.name')}
                </h2>
                <p className="mt-3 text-pretty font-serif text-2xl italic text-muted-foreground">
                  {copyValue(copy, 'boats.captain.tagline')}
                </p>
                <p className="mt-6 text-pretty text-lg leading-relaxed text-muted-foreground">
                  {copyValue(copy, 'boats.captain.p1')}
                </p>
                <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
                  {copyValue(copy, 'boats.captain.p2')}
                </p>
              </div>
            </div>

            {/* Achievement stats */}
            <div className="mt-16 grid gap-6 border-y border-border py-10 sm:grid-cols-3">
              {[0, 1, 2].map((i) => ({
                value: copyValue(copy, `boats.captain.stat.${i}.value`),
                label: copyValue(copy, `boats.captain.stat.${i}.label`),
              })).map((stat) => (
                <div key={stat.label}>
                  <div className="font-serif text-4xl font-medium text-foreground lg:text-5xl">
                    {stat.value}
                  </div>
                  <div className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Story */}
            <div className="mt-16 grid gap-x-16 gap-y-12 md:grid-cols-2">
              {[0, 1, 2, 3].map((i) => (
                <div key={i}>
                  <h3 className="font-serif text-2xl font-medium text-foreground">
                    {copyValue(copy, `boats.captain.story.${i}.title`)}
                  </h3>
                  <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
                    {copyValue(copy, `boats.captain.story.${i}.p1`)}
                  </p>
                  <p
                    className={
                      i === 3
                        ? 'mt-4 text-pretty font-serif text-xl italic leading-relaxed text-foreground'
                        : 'mt-4 text-pretty leading-relaxed text-muted-foreground'
                    }
                  >
                    {copyValue(copy, `boats.captain.story.${i}.p2`)}
                  </p>
                </div>
              ))}
            </div>

            {/* Operations & guest experience */}
            <div className="mt-16 border-t border-border pt-16">
              <p className="mb-8 flex items-center gap-3 text-sm uppercase tracking-[0.3em] text-accent">
                <span className="h-px w-10 bg-accent" />
                {copyValue(copy, 'boats.team.eyebrow')}
              </p>
              <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
                <div className="overflow-hidden rounded-3xl border border-border">
                  <img
                    src={copyValue(copy, 'boats.team.image')}
                    alt={copyValue(copy, 'boats.team.imageAlt')}
                    className="aspect-[4/5] h-full w-full object-cover"
                  />
                </div>

                <div>
                  <h3 className="text-balance font-serif text-4xl font-medium leading-tight text-foreground lg:text-5xl">
                    {copyValue(copy, 'boats.team.name')}
                  </h3>
                  <p className="mt-3 text-pretty font-serif text-2xl italic text-muted-foreground">
                    {copyValue(copy, 'boats.team.role')}
                  </p>
                  <p className="mt-6 text-pretty text-lg leading-relaxed text-muted-foreground">
                    {copyValue(copy, 'boats.team.bio')}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Cross-links to other ventures */}
        <section className="bg-secondary py-24 lg:py-32">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="max-w-2xl">
              <p className="mb-4 flex items-center gap-3 text-sm uppercase tracking-[0.3em] text-accent">
                <span className="h-px w-10 bg-accent" />
                {copyValue(copy, 'division.moreFrom')}
              </p>
              <h2 className="text-balance font-serif text-4xl font-medium leading-tight text-foreground lg:text-5xl">
                {copyValue(copy, 'division.exploreRest')}
              </h2>
            </div>

            <div className="mt-14 grid gap-6 sm:grid-cols-3">
              {others.map((b) => (
                <Link
                  key={b.slug}
                  href={`/${b.slug}`}
                  className="group flex flex-col rounded-2xl border border-border bg-card p-8 transition-all hover:border-accent/40 hover:shadow-lg hover:shadow-primary/5"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-secondary text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                      <b.icon className="h-5 w-5" strokeWidth={1.5} />
                    </span>
                    <ArrowUpRight className="h-5 w-5 text-muted-foreground transition-colors group-hover:text-accent" />
                  </div>
                  <h3 className="mt-6 font-serif text-xl font-medium text-foreground">
                    {b.fullName}
                  </h3>
                  <p className="mt-2 text-pretty leading-relaxed text-muted-foreground">
                    {b.summary}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <Contact />
      </main>
      <SiteFooter />
    </>
  )
}
