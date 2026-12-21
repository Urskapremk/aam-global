'use server'

import { db, pool } from '@/lib/db'
import { siteContent } from '@/lib/db/schema'
import { isAdmin } from '@/lib/admin-auth'
import { revalidatePath } from 'next/cache'
import {
  CONTENT_FIELDS,
  IMAGE_KEYS,
  defaultFor,
  storageKey,
} from '@/lib/site-content'
import { LANGS, type Lang } from '@/lib/i18n/translations'
import { eq } from 'drizzle-orm'

let tableReady: Promise<void> | null = null

function ensureSiteContentTable() {
  tableReady ??= (async () => {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS site_content (
        key text PRIMARY KEY,
        value text NOT NULL DEFAULT '',
        "updatedAt" timestamp NOT NULL DEFAULT now()
      )
    `)
  })().catch((error) => {
    tableReady = null
    throw error
  })
  return tableReady
}

export async function getAllContent() {
  if (!process.env.DATABASE_URL) return {}
  await ensureSiteContentTable()
  const rows = await db.select().from(siteContent)
  const map: Record<string, string> = {}
  for (const row of rows) map[row.key] = row.value
  return map
}

function allowedKeys() {
  const keys = new Set<string>()
  for (const field of CONTENT_FIELDS) {
    if (IMAGE_KEYS.has(field.key)) {
      keys.add(field.key)
      continue
    }
    for (const lang of LANGS) keys.add(storageKey(lang, field.key))
  }
  return keys
}

export async function saveContent(
  entries: Record<string, string>,
  lang: Lang = 'en',
) {
  if (!(await isAdmin())) throw new Error('Unauthorized')
  if (!process.env.DATABASE_URL) throw new Error('Database is not configured')

  await ensureSiteContentTable()
  const allowed = allowedKeys()

  for (const [rawKey, value] of Object.entries(entries)) {
    const fieldKey = rawKey.includes(':') ? rawKey.slice(rawKey.indexOf(':') + 1) : rawKey
    const key =
      IMAGE_KEYS.has(fieldKey) || IMAGE_KEYS.has(rawKey)
        ? fieldKey
        : storageKey(lang, fieldKey)
    if (!allowed.has(key) && !allowed.has(rawKey)) continue
    const storeKey = allowed.has(rawKey) ? rawKey : key
    const fallback = defaultFor(IMAGE_KEYS.has(fieldKey) ? 'en' : lang, fieldKey)
    // Empty or unchanged values fall back to the built-in copy, so drop the override.
    if (!value || value === fallback) {
      await db.delete(siteContent).where(eq(siteContent.key, storeKey))
      continue
    }
    await db
      .insert(siteContent)
      .values({ key: storeKey, value, updatedAt: new Date() })
      .onConflictDoUpdate({
        target: siteContent.key,
        set: { value, updatedAt: new Date() },
      })
  }

  revalidatePath('/', 'layout')
  revalidatePath('/admin/content')
}
