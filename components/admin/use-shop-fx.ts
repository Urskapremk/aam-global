'use client'

import useSWR from 'swr'
import { getShopFxRates } from '@/app/actions/shop-fx'

/** Live shop FX rates for admin multi-currency display (Ar / EUR / Rand). */
export function useShopFx() {
  const { data } = useSWR('shop-fx-rates', getShopFxRates, {
    revalidateOnFocus: false,
    dedupingInterval: 60 * 60 * 1000,
  })
  return data
}
