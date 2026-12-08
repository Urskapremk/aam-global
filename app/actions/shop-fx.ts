'use server'

import { getFxRates } from './fuel'
import type { ConversionRates } from '@/lib/currency'

/**
 * Conversion factors for deriving public EUR catalogue prices from Ariary
 * base amounts, and for admin multi-currency display.
 * Do not use these rates to render secondary Ar/R lines on the public storefront.
 */
export async function getShopFxRates(): Promise<ConversionRates> {
  const fx = await getFxRates()
  return { arPerEur: fx.arPerEur, arPerZar: fx.arPerZar }
}
