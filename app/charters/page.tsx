import type { Metadata } from 'next'
import { DivisionPage } from '@/components/division-page'
import { getBusiness } from '@/lib/businesses'
import { getPublishedExcursions } from '@/app/actions/excursions'
import { getSiteCopy } from '@/lib/site-copy'
import { applyBusiness } from '@/lib/site-content'

const business = getBusiness('charters')!

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  const copy = await getSiteCopy()
  const current = applyBusiness(business, copy)
  return {
    title: { absolute: `${current.fullName} — ${current.eyebrow}` },
    description: current.description,
  }
}

export default async function ChartersPage() {
  const rows = await getPublishedExcursions()
  const excursions = rows.map((r) => ({
    id: r.id,
    title: r.title,
    description: r.description,
    duration: r.duration,
    price: r.price,
    priceUnit: r.priceUnit,
    image: r.image,
  }))
  return <DivisionPage business={business} excursions={excursions} />
}
