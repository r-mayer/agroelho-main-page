'use client'
import { useRef, useState } from 'react'
import { productSlides } from './content'
import { CampaignCard } from './Showcase'

export function ProductGallery() {
  const [current, setCurrent] = useState(0)
  const start = useRef<{ x: number; y: number } | null>(null)
  const move = (step: number) => setCurrent((index) => (index + step + productSlides.length) % productSlides.length)

  return (
    <section
      className="wrap product-gallery"
      aria-label="Destaques de produtos"
      aria-roledescription="carrossel"
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault()
          move(event.key === 'ArrowLeft' ? -1 : 1)
        }
      }}
    >
      <div
        className="slide-pane"
        aria-live="polite"
        onTouchStart={(event) => {
          const touch = event.touches[0]
          start.current = { x: touch.clientX, y: touch.clientY }
        }}
        onTouchCancel={() => {
          start.current = null
        }}
        onTouchEnd={(event) => {
          if (!start.current) return
          const touch = event.changedTouches[0]
          const dx = touch.clientX - start.current.x
          const dy = touch.clientY - start.current.y
          start.current = null
          if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) move(dx < 0 ? 1 : -1)
        }}
      >
        <CampaignCard kind="cats" campaign={productSlides[current]} />
      </div>
      {[-1, 1].map((step) => (
        <button
          type="button"
          key={step}
          className={'gallery-step ' + (step < 0 ? 'prev' : 'next')}
          aria-label={step < 0 ? 'Destaque anterior' : 'Próximo destaque'}
          onClick={() => move(step)}
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2">
            <path d={step < 0 ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'} />
          </svg>
        </button>
      ))}
    </section>
  )
}
