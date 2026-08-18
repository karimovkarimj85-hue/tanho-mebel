import { useRef, useState, type PointerEvent as ReactPointerEvent } from 'react'
import { createPortal } from 'react-dom'

interface PhotoGalleryProps {
  images: string[]
  alt: string
  hint: string
}

export function PhotoGallery({ images, alt, hint }: PhotoGalleryProps) {
  const [index, setIndex] = useState(0)
  const [open, setOpen] = useState(false)
  const startX = useRef(0)
  const photos = images.length ? images : []
  const current = photos[index] ?? photos[0]

  const go = (next: number) => {
    if (!photos.length) return
    setIndex((next + photos.length) % photos.length)
  }

  const onDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    startX.current = e.clientX
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  const onUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    const dx = e.clientX - startX.current
    if (dx > 40) go(index - 1)
    else if (dx < -40) go(index + 1)
  }

  if (!current) return null

  return (
    <>
      <div className="gallery">
        <div
          className="gallery__stage"
          onPointerDown={onDown}
          onPointerUp={onUp}
          onClick={() => setOpen(true)}
        >
          <img src={current} alt={alt} />
        </div>
        {photos.length > 1 && (
          <div className="gallery__dots">
            {photos.map((src, i) => (
              <button
                key={src}
                type="button"
                className={i === index ? 'is-active' : ''}
                aria-label={`${i + 1}`}
                onClick={(e) => {
                  e.stopPropagation()
                  setIndex(i)
                }}
              />
            ))}
          </div>
        )}
        <p className="gallery__hint">{hint}</p>
      </div>

      {open &&
        createPortal(
          <div className="gallery-modal" role="dialog" aria-modal>
            <div
              className="gallery-modal__stage"
              onPointerDown={onDown}
              onPointerUp={onUp}
            >
              <img src={current} alt={alt} />
            </div>
            {photos.length > 1 && (
              <div className="gallery__nav">
                <button type="button" className="btn btn--ghost" onClick={() => go(index - 1)}>
                  ←
                </button>
                <button type="button" className="btn btn--ghost" onClick={() => go(index + 1)}>
                  →
                </button>
              </div>
            )}
            <button type="button" className="btn btn--ghost" onClick={() => setOpen(false)}>
              ✕
            </button>
          </div>,
          document.body,
        )}
    </>
  )
}
