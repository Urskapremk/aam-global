import { getAllContent } from '@/app/actions/site-content'
import { editorValues } from '@/lib/site-copy'
import { ContentEditor } from '@/components/admin/content-editor'
import { LANGS } from '@/lib/i18n/translations'

export const dynamic = 'force-dynamic'

export default async function AdminContentPage() {
  const overrides = await getAllContent()
  const initial = Object.fromEntries(
    LANGS.map((lang) => [lang, editorValues(overrides, lang)]),
  ) as Record<(typeof LANGS)[number], Record<string, string>>
  return <ContentEditor initial={initial} />
}
