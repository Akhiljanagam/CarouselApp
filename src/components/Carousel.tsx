import { useEffect, useMemo, useRef, useState } from 'react'

export type CarouselItem = {
  id: string
  imageSrc: string
  title: string
  description?: string
}

type Props = {
  items: CarouselItem[]
  imageDurationMs?: number
  contentDurationMs?: number
  transitionMs?: number
  className?: string
}

export function Carousel({
  items,
  imageDurationMs = 2500,
  contentDurationMs = 2000,
  transitionMs = 500,
  className,
}: Props) {
  const safeItems = useMemo(() => items.filter(Boolean), [items])
  const [index, setIndex] = useState(0)
  const [showBack, setShowBack] = useState(false)
  const timerRef = useRef<number | null>(null)

  useEffect(() => {
    if (safeItems.length === 0) return

    function scheduleNext() {
      const duration = showBack ? contentDurationMs : imageDurationMs
      timerRef.current = window.setTimeout(() => {
        if (showBack) {
          // After showing content, go to next item and show its image
          setIndex((prev) => (prev + 1) % safeItems.length)
          setShowBack(false)
        } else {
          // After showing image, flip to show content of same item
          setShowBack(true)
        }
      }, duration)
    }

    scheduleNext()
    return () => {
      if (timerRef.current) {
        window.clearTimeout(timerRef.current)
      }
    }
  }, [safeItems.length, showBack, imageDurationMs, contentDurationMs])

  if (safeItems.length === 0) return null

  const current = safeItems[index]

  return (
    <div className={`carousel ${className ?? ''}`.trim()}>
      <div
        className={`flip-card ${showBack ? 'show-back' : 'show-front'}`}
        style={{ transitionDuration: `${transitionMs}ms` }}
      >
        <div className="flip-card-inner">
          <div className="flip-card-front">
            <img src={current.imageSrc} alt={current.title} className="carousel-image" />
            <div className="image-caption">{current.title}</div>
          </div>
          <div className="flip-card-back">
            <div className="content">
              <h3>{current.title}</h3>
              {current.description && <p>{current.description}</p>}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Carousel


