'use client'

import { createContext, useContext, useMemo, type ReactNode } from 'react'
import { CONTENT_DEFAULTS, copyValue, fillCopy } from '@/lib/site-content'

type CopyApi = {
  values: Record<string, string>
  t: (key: string) => string
  fill: (key: string, vars: Record<string, string>) => string
}

const SiteCopyContext = createContext<CopyApi | null>(null)

export function SiteCopyProvider({
  values,
  children,
}: {
  values: Record<string, string>
  children: ReactNode
}) {
  const api = useMemo<CopyApi>(
    () => ({
      values,
      t: (key: string) => copyValue(values, key),
      fill: (key: string, vars: Record<string, string>) =>
        fillCopy(copyValue(values, key), vars),
    }),
    [values],
  )

  return (
    <SiteCopyContext.Provider value={api}>{children}</SiteCopyContext.Provider>
  )
}

export function useCopy(): CopyApi {
  const ctx = useContext(SiteCopyContext)
  if (ctx) return ctx
  return {
    values: CONTENT_DEFAULTS,
    t: (key: string) => copyValue(CONTENT_DEFAULTS, key),
    fill: (key: string, vars: Record<string, string>) =>
      fillCopy(copyValue(CONTENT_DEFAULTS, key), vars),
  }
}
