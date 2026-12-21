'use client'

import { useMemo, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Loader2, Check } from 'lucide-react'
import { CONTENT_FIELDS, IMAGE_KEYS, storageKey } from '@/lib/site-content'
import { ImageUpload } from '@/components/admin/image-upload'
import { saveContent } from '@/app/actions/site-content'
import { LANGS, type Lang } from '@/lib/i18n/translations'

const LANG_LABEL: Record<Lang, string> = {
  en: 'English',
  sl: 'Slovenščina',
  fr: 'Français',
}

export function ContentEditor({
  initial,
}: {
  initial: Record<Lang, Record<string, string>>
}) {
  const router = useRouter()
  const [lang, setLang] = useState<Lang>('en')
  const [byLang, setByLang] = useState(initial)
  const [query, setQuery] = useState('')
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  const values = byLang[lang]
  const groups = useMemo(() => {
    const needle = query.trim().toLowerCase()
    const visible = CONTENT_FIELDS.filter((field) => {
      if (!needle) return true
      return (
        field.label.toLowerCase().includes(needle) ||
        field.group.toLowerCase().includes(needle) ||
        field.key.toLowerCase().includes(needle) ||
        (values[field.key] ?? '').toLowerCase().includes(needle)
      )
    })
    return Array.from(new Set(visible.map((field) => field.group))).map(
      (group) => ({
        group,
        fields: visible.filter((field) => field.group === group),
      }),
    )
  }, [query, values])

  function set(key: string, value: string) {
    setByLang((current) => {
      if (IMAGE_KEYS.has(key)) {
        const next = { ...current }
        for (const code of LANGS) {
          next[code] = { ...next[code], [key]: value }
        }
        return next
      }
      return {
        ...current,
        [lang]: { ...current[lang], [key]: value },
      }
    })
    setSaved(false)
  }

  async function handleSave() {
    setSaving(true)
    setSaved(false)
    try {
      const entries: Record<string, string> = {}
      for (const field of CONTENT_FIELDS) {
        const value = values[field.key] ?? ''
        entries[storageKey(lang, field.key)] = value
      }
      await saveContent(entries, lang)
      setSaved(true)
      router.refresh()
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="max-w-3xl">
      <div className="mb-6">
        <h1 className="font-serif text-2xl text-foreground">Texts &amp; images</h1>
        <p className="text-sm text-muted-foreground">
          Edit every public website text and replace page photos. English,
          Slovenian, and French are saved separately. Images are shared across
          languages. Shop product names, prices, and photos stay in Shop
          products.
        </p>
      </div>

      <div className="mb-5 flex flex-wrap items-center gap-2">
        {LANGS.map((code) => (
          <button
            key={code}
            type="button"
            onClick={() => {
              setLang(code)
              setSaved(false)
            }}
            className={`rounded-full px-4 py-2 text-sm font-medium ${
              lang === code
                ? 'bg-primary text-primary-foreground'
                : 'border border-border bg-background text-foreground'
            }`}
          >
            {LANG_LABEL[code]}
          </button>
        ))}
      </div>

      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search texts and images…"
        className="input mb-6"
      />

      <div className="flex flex-col gap-8">
        {groups.map(({ group, fields }) => (
          <div
            key={group}
            className="rounded-xl border border-border bg-background p-5"
          >
            <h2 className="mb-4 font-serif text-lg text-foreground">{group}</h2>
            <div className="flex flex-col gap-4">
              {fields.map((field) => (
                <div key={field.key}>
                  <label className="mb-1.5 block text-sm font-medium text-foreground">
                    {field.label}
                  </label>
                  {field.type === 'text' && (
                    <input
                      value={values[field.key] ?? ''}
                      onChange={(e) => set(field.key, e.target.value)}
                      className="input"
                    />
                  )}
                  {field.type === 'textarea' && (
                    <textarea
                      value={values[field.key] ?? ''}
                      onChange={(e) => set(field.key, e.target.value)}
                      rows={4}
                      className="input"
                    />
                  )}
                  {field.type === 'image' && (
                    <ImageUpload
                      value={values[field.key] || null}
                      onChange={(url) => set(field.key, url ?? '')}
                      label=""
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="sticky bottom-4 mt-8 flex items-center gap-3">
        <button
          type="button"
          onClick={handleSave}
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-lg hover:bg-primary/90 disabled:opacity-60"
        >
          {saving ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : saved ? (
            <Check className="h-4 w-4" />
          ) : null}
          {saved ? 'Saved' : 'Save changes'}
        </button>
        <span className="text-sm text-muted-foreground">
          Saving {LANG_LABEL[lang]}
        </span>
      </div>
    </div>
  )
}
