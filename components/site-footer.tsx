import Link from 'next/link'
import { Anchor } from 'lucide-react'
import { BUSINESSES } from '@/lib/businesses'
import { getSiteCopy } from '@/lib/site-copy'
import { applyBusiness, copyValue, fillCopy } from '@/lib/site-content'

export async function SiteFooter() {
  const copy = await getSiteCopy()
  const businesses = BUSINESSES.map((business) => applyBusiness(business, copy))
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2.5">
              <Anchor className="h-5 w-5" strokeWidth={1.5} />
              <span className="font-serif text-2xl font-semibold tracking-[0.2em]">
                {copyValue(copy, 'nav.brand')}
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-pretty leading-relaxed text-primary-foreground/70">
              {copyValue(copy, 'footer.blurb')}
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-primary-foreground/60">
              {copyValue(copy, 'footer.ventures')}
            </h4>
            <ul className="mt-4 space-y-3">
              {businesses.map((b) => (
                <li key={b.slug}>
                  <Link
                    href={`/${b.slug}`}
                    className="text-primary-foreground/80 transition-colors hover:text-primary-foreground"
                  >
                    {b.fullName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-primary-foreground/60">
              {copyValue(copy, 'footer.company')}
            </h4>
            <ul className="mt-4 space-y-3">
              <li>
                <Link
                  href="/#about"
                  className="text-primary-foreground/80 transition-colors hover:text-primary-foreground"
                >
                  {copyValue(copy, 'footer.about')}
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="text-primary-foreground/80 transition-colors hover:text-primary-foreground"
                >
                  {copyValue(copy, 'footer.blog')}
                </Link>
              </li>
              <li>
                <a
                  href="#contact"
                  className="text-primary-foreground/80 transition-colors hover:text-primary-foreground"
                >
                  {copyValue(copy, 'footer.contact')}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-primary-foreground/15 pt-8 text-sm text-primary-foreground/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            {fillCopy(copyValue(copy, 'footer.copyright'), {
              year: String(new Date().getFullYear()),
            })}
          </p>
          <p>{copyValue(copy, 'footer.location')}</p>
        </div>
      </div>
    </footer>
  )
}
