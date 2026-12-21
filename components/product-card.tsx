'use client'

import { useEffect, useId, useRef, useState, type TouchEvent } from 'react'
import { ChevronLeft, ChevronRight, Plus, X, ZoomIn } from 'lucide-react'
import { useCart } from '@/components/cart-context'
import {
  formatEur,
  normalizeShopPriceUnit,
  type Product,
} from '@/lib/products'
import { useCopy } from '@/components/site-copy-provider'

function galleryFor(product: Product): string[] {
  const urls = [product.image, product.image2, product.image3].filter(
    (u): u is string => Boolean(u),
  )
  return urls.length > 0 ? urls : ['/placeholder.svg']
}

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart()
  const copy = useCopy()
  const t = (key: string) => {
    if (key === 'piece') return copy.t('shop.priceUnit.piece')
    if (key === 'set') return copy.t('shop.priceUnit.set')
    if (key === 'View full description') return copy.t('shop.viewDescription')
    if (key === 'Close full image') return copy.t('shop.closeImage')
    if (key === 'Close full description') return copy.t('shop.closeDescription')
    return key
  }
  const [photoIndex, setPhotoIndex] = useState(0)
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [descOpen, setDescOpen] = useState(false)
  const titleId = useId()
  const descTitleId = useId()
  const touchStartX = useRef<number | null>(null)
  const didSwipe = useRef(false)
  const priceUnit = normalizeShopPriceUnit(product.priceUnit)

  const gallery = galleryFor(product)
  const imageSrc = gallery[Math.min(photoIndex, gallery.length - 1)] ?? gallery[0]
  const hasGallery = gallery.length > 1
  const galleryLen = gallery.length
  const overlayOpen = lightboxOpen || descOpen

  const goPrev = () =>
    setPhotoIndex((i) => (i - 1 + galleryLen) % galleryLen)
  const goNext = () => setPhotoIndex((i) => (i + 1) % galleryLen)

  useEffect(() => {
    setPhotoIndex(0)
  }, [product.id, product.image, product.image2, product.image3])

  useEffect(() => {
    if (!overlayOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxOpen(false)
        setDescOpen(false)
        return
      }
      if (!lightboxOpen || !hasGallery) return
      if (e.key === 'ArrowLeft') {
        setPhotoIndex((i) => (i - 1 + galleryLen) % galleryLen)
      }
      if (e.key === 'ArrowRight') {
        setPhotoIndex((i) => (i + 1) % galleryLen)
      }
    }
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [overlayOpen, lightboxOpen, hasGallery, galleryLen])

  const onGalleryTouchStart = (e: TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null
    didSwipe.current = false
  }

  const onGalleryTouchEnd = (e: TouchEvent) => {
    if (touchStartX.current == null || !hasGallery) return
    const endX = e.changedTouches[0]?.clientX
    if (endX == null) {
      touchStartX.current = null
      return
    }
    const dx = endX - touchStartX.current
    touchStartX.current = null
    if (Math.abs(dx) < 40) return
    didSwipe.current = true
    if (dx < 0) goNext()
    else goPrev()
  }

  const openLightbox = () => {
    if (didSwipe.current) {
      didSwipe.current = false
      return
    }
    setLightboxOpen(true)
  }

  const cardDots = (
    <div className="flex items-center gap-0.5">
      {gallery.map((_, i) => (
        <button
          key={i}
          type="button"
          onClick={(e) => {
            e.stopPropagation()
            setPhotoIndex(i)
          }}
          aria-label={copy.fill('shop.showPhoto', { n: String(i + 1) })}
          aria-pressed={photoIndex === i}
          className="flex h-9 w-9 items-center justify-center"
        >
          <span
            className={`h-2.5 w-2.5 rounded-full transition-colors ${
              photoIndex === i ? 'bg-foreground' : 'bg-foreground/35'
            }`}
          />
        </button>
      ))}
    </div>
  )

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all hover:border-accent/40 hover:shadow-lg hover:shadow-primary/5">
      <div className="relative aspect-square overflow-hidden bg-secondary">
        <button
          type="button"
          onClick={openLightbox}
          onTouchStart={onGalleryTouchStart}
          onTouchEnd={onGalleryTouchEnd}
          className="absolute inset-0 z-0 cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-inset"
          aria-label={copy.fill('shop.viewImage', { name: product.name })}
        >
          <img
            src={imageSrc}
            alt={product.alt}
            className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
            draggable={false}
          />
          <span className="pointer-events-none absolute bottom-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-background/85 text-muted-foreground opacity-100 shadow-sm backdrop-blur sm:opacity-0 sm:transition-opacity sm:group-hover:opacity-100 sm:group-focus-within:opacity-100">
            <ZoomIn className="h-4 w-4" strokeWidth={1.75} aria-hidden />
          </span>
        </button>
        {hasGallery && (
          <div className="absolute bottom-2 left-1/2 z-10 flex -translate-x-1/2 rounded-full bg-background/85 px-1 py-0.5 backdrop-blur">
            {cardDots}
          </div>
        )}
        <span className="pointer-events-none absolute left-3 top-3 z-10 rounded-full bg-background/90 px-3 py-1 text-xs font-medium tracking-wide text-muted-foreground backdrop-blur">
          {copy.t(`shop.category.${product.category}`) || product.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-serif text-lg font-medium leading-snug text-foreground">
          {product.name}
        </h3>
        <button
          type="button"
          onClick={() => {
            setLightboxOpen(false)
            setDescOpen(true)
          }}
          aria-label={t('View full description')}
          className="mt-2 cursor-pointer rounded-sm text-left text-sm leading-relaxed text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-card"
        >
          <span className="line-clamp-2">{product.description}</span>
        </button>

        <div className="mt-4 flex items-center justify-between pt-1">
          <div className="flex flex-col">
            <span className="font-serif text-xl font-medium tabular-nums text-foreground">
              {formatEur(product.price)}{' '}
              <span className="font-sans text-xs font-normal text-muted-foreground">
                / {t(priceUnit)}
              </span>
            </span>
          </div>
          {product.soldOut ? (
            <span className="rounded-full border border-border px-4 py-2.5 text-sm font-medium text-muted-foreground">
              {copy.t('shop.soldOut')}
            </span>
          ) : (
            <button
              type="button"
              onClick={() => addItem(product.id)}
              className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              <Plus className="h-4 w-4" />
              {copy.t('shop.add')}
            </button>
          )}
        </div>
      </div>

      {lightboxOpen && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="relative flex max-h-full w-full max-w-4xl flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex w-full items-center justify-between gap-3">
              <p
                id={titleId}
                className="truncate font-serif text-lg text-background sm:text-xl"
              >
                {product.name}
              </p>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label={t('Close full image')}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-background/15 text-background transition-colors hover:bg-background/25"
              >
                <X className="h-5 w-5" strokeWidth={1.5} />
              </button>
            </div>
            <div
              className="relative w-full"
              onTouchStart={onGalleryTouchStart}
              onTouchEnd={onGalleryTouchEnd}
            >
              <img
                src={imageSrc}
                alt={product.alt}
                className="max-h-[min(80vh,720px)] w-full rounded-xl bg-secondary object-contain shadow-lg"
                draggable={false}
              />
              {hasGallery && (
                <>
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label={copy.t('shop.previousPhoto')}
                    className="absolute left-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-background/90 text-foreground shadow-md backdrop-blur transition-colors hover:bg-background"
                  >
                    <ChevronLeft className="h-6 w-6" strokeWidth={1.75} />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label={copy.t('shop.nextPhoto')}
                    className="absolute right-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-background/90 text-foreground shadow-md backdrop-blur transition-colors hover:bg-background"
                  >
                    <ChevronRight className="h-6 w-6" strokeWidth={1.75} />
                  </button>
                </>
              )}
            </div>
            {hasGallery && (
              <div className="mt-3 flex items-center gap-0.5">
                {gallery.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setPhotoIndex(i)}
                    aria-label={copy.fill('shop.showPhoto', { n: String(i + 1) })}
                    aria-pressed={photoIndex === i}
                    className="flex h-10 w-10 items-center justify-center"
                  >
                    <span
                      className={`h-3 w-3 rounded-full transition-colors ${
                        photoIndex === i
                          ? 'bg-background'
                          : 'bg-background/45'
                      }`}
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {descOpen && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-labelledby={descTitleId}
          onClick={() => setDescOpen(false)}
        >
          <div
            className="relative flex max-h-full w-full max-w-lg flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex w-full items-center justify-between gap-3">
              <p
                id={descTitleId}
                className="truncate font-serif text-lg text-background sm:text-xl"
              >
                {product.name}
              </p>
              <button
                type="button"
                onClick={() => setDescOpen(false)}
                aria-label={t('Close full description')}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-background/15 text-background transition-colors hover:bg-background/25"
              >
                <X className="h-5 w-5" strokeWidth={1.5} />
              </button>
            </div>
            <div className="max-h-[min(70vh,560px)] overflow-y-auto rounded-xl bg-card p-5 shadow-lg sm:p-6">
              <p className="whitespace-pre-line text-sm leading-relaxed text-foreground sm:text-base">
                {product.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </article>
  )
}
