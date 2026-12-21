import 'server-only'

import { cache } from 'react'
import { connection } from 'next/server'
import { getLang } from '@/lib/i18n/server'
import { getAllContent } from '@/app/actions/site-content'
import {
  copyValue,
  resolveContent,
  type ContentField,
} from '@/lib/site-content'
import type { Lang } from '@/lib/i18n/translations'

export const getSiteCopy = cache(async (lang?: Lang) => {
  if (process.env.DATABASE_URL) await connection()
  const active = lang ?? (await getLang())
  let overrides: Record<string, string> = {}
  if (process.env.DATABASE_URL) {
    overrides = await getAllContent().catch(() => ({}))
  }
  return resolveContent(overrides, active)
})

export async function copy(key: string) {
  const values = await getSiteCopy()
  return copyValue(values, key)
}

export function editorValues(
  overrides: Record<string, string>,
  lang: Lang,
): Record<string, string> {
  return resolveContent(overrides, lang)
}

export type { ContentField }
