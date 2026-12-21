'use client'

import { useState, useRef, useEffect, useId } from 'react'
import { Upload, X, Loader2, ClipboardPaste } from 'lucide-react'
import { uploadImage } from '@/app/actions/upload'
import { useT } from '@/lib/i18n/context'
import { shrinkImageToDataUrl, dataUrlToFile } from '@/lib/image-client'

function imageFromClipboardData(data: DataTransfer | null): File | null {
  if (!data) return null
  for (const item of Array.from(data.items)) {
    if (item.kind === 'file' && item.type.startsWith('image/')) {
      const blob = item.getAsFile()
      if (blob) {
        const ext = blob.type.split('/')[1] || 'png'
        return new File([blob], `screenshot-${Date.now()}.${ext}`, {
          type: blob.type,
        })
      }
    }
  }
  return null
}

// Several upload fields can listen for Ctrl+V on the same page; only the one the
// user last interacted with (or the first mounted) may take the pasted image.
const pasteFieldIds: string[] = []
let activePasteFieldId: string | null = null

function isPasteTarget(id: string) {
  const target =
    activePasteFieldId && pasteFieldIds.includes(activePasteFieldId)
      ? activePasteFieldId
      : pasteFieldIds[0]
  return target === id
}

export function ImageUpload({
  value,
  onChange,
  label = 'Image',
  listenPaste = false,
  maxEdge = 1920,
  quality = 0.85,
}: {
  value: string | null
  onChange: (url: string | null) => void
  label?: string
  /** Longest edge in pixels before the JPEG is sent. Document scans want more. */
  maxEdge?: number
  quality?: number
  /** Also accept Ctrl/Cmd+V anywhere on the page while this field is mounted. */
  listenPaste?: boolean
}) {
  const t = useT()
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const uploadingRef = useRef(false)
  const fieldId = useId()

  async function handleFile(file: File) {
    if (uploadingRef.current) return
    uploadingRef.current = true
    setError(null)
    setUploading(true)
    try {
      // Screenshots are multi-MB PNGs; Server Action bodies are capped, so
      // shrink to a JPEG first. GIF/SVG are kept as-is (animation/vector).
      let toSend = file
      if (!/image\/(gif|svg)/.test(file.type)) {
        try {
          const dataUrl = await shrinkImageToDataUrl(file, maxEdge, quality)
          toSend = dataUrlToFile(dataUrl, `${file.name.replace(/\.[^.]+$/, '')}.jpg`)
        } catch {
          toSend = file
        }
      }
      const fd = new FormData()
      fd.append('file', toSend)
      const res = await uploadImage(fd)
      if (res.error) setError(res.error)
      else if (res.url) onChange(res.url)
    } catch (err) {
      console.error('Image upload failed:', err)
      setError(t('Upload failed.'))
    } finally {
      uploadingRef.current = false
      setUploading(false)
    }
  }

  const [pasteBoxOpen, setPasteBoxOpen] = useState(false)
  const pasteBoxRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    if (pasteBoxOpen) pasteBoxRef.current?.focus()
  }, [pasteBoxOpen])

  async function pasteFromClipboard() {
    setError(null)
    // Embedded previews often block navigator.clipboard.read; a focused
    // editable box always receives a real paste event on Ctrl+V.
    if (navigator.clipboard?.read) {
      try {
        const items = await navigator.clipboard.read()
        for (const item of items) {
          const type = item.types.find((t) => t.startsWith('image/'))
          if (type) {
            const blob = await item.getType(type)
            const ext = type.split('/')[1] || 'png'
            await handleFile(
              new File([blob], `screenshot-${Date.now()}.${ext}`, { type }),
            )
            return
          }
        }
      } catch {
        // fall through to the paste box
      }
    }
    setPasteBoxOpen(true)
  }

  function onBoxPaste(e: React.ClipboardEvent) {
    const file = imageFromClipboardData(e.clipboardData)
    e.preventDefault()
    if (!file) {
      setError(t('No image in the clipboard. Take a screenshot first.'))
      return
    }
    setPasteBoxOpen(false)
    handleFile(file)
  }

  function onDrop(e: React.DragEvent) {
    e.preventDefault()
    const file = Array.from(e.dataTransfer.files).find((f) =>
      f.type.startsWith('image/'),
    )
    if (file) handleFile(file)
  }

  // Only reacts when the clipboard holds an image, so text pastes into other
  // inputs of the form are unaffected.
  const handleFileRef = useRef(handleFile)
  handleFileRef.current = handleFile
  useEffect(() => {
    if (!listenPaste) return
    pasteFieldIds.push(fieldId)
    function onPaste(e: ClipboardEvent) {
      if (!isPasteTarget(fieldId)) return
      const file = imageFromClipboardData(e.clipboardData)
      if (!file) return
      e.preventDefault()
      handleFileRef.current(file)
    }
    document.addEventListener('paste', onPaste)
    return () => {
      document.removeEventListener('paste', onPaste)
      const i = pasteFieldIds.indexOf(fieldId)
      if (i >= 0) pasteFieldIds.splice(i, 1)
      if (activePasteFieldId === fieldId) activePasteFieldId = null
    }
  }, [listenPaste, fieldId])

  return (
    <div
      onPointerDownCapture={() => {
        activePasteFieldId = fieldId
      }}
      onFocusCapture={() => {
        activePasteFieldId = fieldId
      }}
    >
      <label className="mb-1.5 block text-sm font-medium text-foreground">
        {t(label)}
      </label>

      <div className="flex flex-wrap items-start gap-3">
        {value ? (
          <div className="relative inline-block">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={value || '/placeholder.svg'}
              alt={t('Preview')}
              className="h-36 w-52 rounded-lg border border-border object-cover"
            />
            <button
              type="button"
              onClick={() => onChange(null)}
              aria-label={t('Remove image')}
              className="absolute -right-2 -top-2 inline-flex h-7 w-7 items-center justify-center rounded-full bg-primary text-background shadow"
            >
              <X className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              disabled={uploading}
              className="mt-2 inline-flex w-52 items-center justify-center gap-2 rounded-lg border border-border bg-secondary px-3 py-2 text-sm text-foreground transition-colors hover:border-accent disabled:opacity-50"
            >
              {uploading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Upload className="h-4 w-4" />
              )}
              {uploading ? t('Uploading…') : t('Replace image')}
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            onPaste={(e) => {
              const file = imageFromClipboardData(e.clipboardData)
              if (file) {
                e.preventDefault()
                handleFile(file)
              }
            }}
            onDragOver={(e) => e.preventDefault()}
            onDrop={onDrop}
            disabled={uploading}
            className="flex h-36 w-52 flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-border bg-secondary text-sm text-muted-foreground transition-colors hover:border-accent hover:text-foreground"
          >
            {uploading ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" />
                {t('Uploading…')}
              </>
            ) : (
              <>
                <Upload className="h-5 w-5" />
                {t('Upload image')}
              </>
            )}
          </button>
        )}

        <button
          type="button"
          onClick={pasteFromClipboard}
          disabled={uploading}
          className="inline-flex items-center gap-2 rounded-lg border border-border bg-secondary px-3 py-2 text-sm text-foreground transition-colors hover:border-accent disabled:opacity-50"
        >
          <ClipboardPaste className="h-4 w-4" />
          {value ? t('Replace with screenshot') : t('Paste screenshot')}
          <span className="text-xs text-muted-foreground">Ctrl+V</span>
        </button>
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0]
          if (file) handleFile(file)
          e.target.value = ''
        }}
      />

      {pasteBoxOpen && !uploading && (
        <div className="mt-2 flex items-start gap-2">
          <textarea
            ref={pasteBoxRef}
            onPaste={onBoxPaste}
            onKeyDown={(e) => {
              if (e.key === 'Escape') setPasteBoxOpen(false)
              else if (!(e.ctrlKey || e.metaKey)) e.preventDefault()
            }}
            onBlur={() => setPasteBoxOpen(false)}
            aria-label={t('Paste an image with Ctrl+V')}
            placeholder={t('Click here and press Ctrl+V (Mac: Cmd+V)')}
            rows={2}
            className="w-52 resize-none rounded-lg border-2 border-dashed border-accent bg-background px-3 py-2 text-sm text-foreground caret-transparent placeholder:text-muted-foreground focus:outline-none"
          />
          <button
            type="button"
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => setPasteBoxOpen(false)}
            aria-label={t('Close')}
            className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-border text-muted-foreground hover:text-foreground"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {error && <p className="mt-1.5 text-sm text-red-500">{error}</p>}
    </div>
  )
}
