import type { Metadata } from 'next'
import { DivisionPage } from '@/components/division-page'
import { getBusiness } from '@/lib/businesses'
import { getSiteCopy } from '@/lib/site-copy'
import { applyBusiness } from '@/lib/site-content'

const business = getBusiness('fishing')!

export async function generateMetadata(): Promise<Metadata> {
  const copy = await getSiteCopy()
  const current = applyBusiness(business, copy)
  return {
    title: { absolute: `${current.fullName} — ${current.eyebrow}` },
    description: current.description,
  }
}

export default function FishingPage() {
  return <DivisionPage business={business} />
}
