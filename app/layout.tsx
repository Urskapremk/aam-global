import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Suspense } from 'react'
import { Geist, Cormorant_Garamond } from 'next/font/google'
import './globals.css'
import { connection } from 'next/server'
import { CartProvider } from '@/components/cart-context'
import { CartDrawer } from '@/components/cart-drawer'
import { AnalyticsBeacon } from '@/components/analytics-beacon'
import { getPublishedProducts } from '@/app/actions/shop-products'
import { getShopFxRates } from '@/app/actions/shop-fx'
import { toProduct, PRODUCTS } from '@/lib/products'
import { SiteCopyProvider } from '@/components/site-copy-provider'
import { getSiteCopy } from '@/lib/site-copy'
import { getLang } from '@/lib/i18n/server'
import { copyValue } from '@/lib/site-content'

const geistSans = Geist({
  subsets: ['latin'],
  variable: '--font-geist-sans',
  display: 'swap',
})

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-cormorant',
  display: 'swap',
})

export async function generateMetadata(): Promise<Metadata> {
  const copy = await getSiteCopy()
  return {
    title: {
      default: copyValue(copy, 'meta.title'),
      template: '%s · AAM',
    },
    description: copyValue(copy, 'meta.description'),
    generator: 'v0.app',
  }
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#1e3a5f',
  // iPhone notch / Dynamic Island: let the app extend under the safe areas so
  // env(safe-area-inset-*) resolves to real values (0 on Samsung/Android).
  viewportFit: 'cover',
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  let catalog = PRODUCTS
  if (process.env.DATABASE_URL) {
    // Opt into a request-time render so admin image/price edits are not stuck
    // behind a prerendered layout snapshot (catalogue feeds CartProvider).
    await connection()
    const [rows, fx] = await Promise.all([
      getPublishedProducts().catch(() => []),
      getShopFxRates().catch(() => null),
    ])
    const dbCatalog = rows.map((r) => toProduct(r, fx?.arPerEur))
    if (dbCatalog.length > 0) catalog = dbCatalog
  }
  const lang = await getLang()
  const copy = await getSiteCopy(lang)
  return (
    <html lang={lang} className={`${geistSans.variable} ${cormorant.variable} bg-background`}>
      <body className="font-sans antialiased">
        <SiteCopyProvider values={copy}>
          <CartProvider catalog={catalog}>
            {children}
            <CartDrawer />
          </CartProvider>
        </SiteCopyProvider>
        <Suspense fallback={null}>
          <AnalyticsBeacon />
        </Suspense>
        {/* Vercel Web Analytics dashboard (enable in Vercel → project → Analytics). */}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
