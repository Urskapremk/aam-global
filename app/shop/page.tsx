import type { Metadata } from 'next'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { ShopStorefront } from '@/components/shop-storefront'
import { getBusiness } from '@/lib/businesses'
import { getSiteCopy } from '@/lib/site-copy'
import { applyBusiness, copyValue } from '@/lib/site-content'

const business = getBusiness('shop')!

export async function generateMetadata(): Promise<Metadata> {
  const copy = await getSiteCopy()
  const current = applyBusiness(business, copy)
  return {
    title: { absolute: `${current.fullName} — ${current.eyebrow}` },
    description: copyValue(copy, 'shop.meta.description'),
  }
}

export default function ShopPage() {
  return (
    <>
      <SiteHeader />
      <ShopStorefront />
      <SiteFooter />
    </>
  )
}
