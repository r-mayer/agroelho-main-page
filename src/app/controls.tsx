'use client'

import { useRef, useState } from 'react'
import { chapters, productSlides, whatsapp } from './content'
import { Icon } from './icons'

export function Menu() {
  const [open, toggle] = useState(false)
  return (
    <div
      className="menu3"
      onKeyDown={(e) => {
        if (e.key === 'Escape') toggle(false)
      }}
    >
      <button aria-label="Menu" aria-expanded={open} onClick={() => toggle(!open)}>
        {open ? '✕' : <Icon name="menu" size={25} />}
      </button>
      <nav aria-label="Principal" data-open={open} onClick={() => toggle(false)}>
        <a href="#servicos">Serviços</a>
        <a href="#setores">Setores</a>
        <a href="#delivery">Delivery</a>
        <a href="#historia">Nossa história</a>
        <a href="#loja">Onde estamos</a>
      </nav>
    </div>
  )
}

export function Slider({ history = false }: { history?: boolean }) {
  const [index, setIndex] = useState(0)
  const start = useRef(0)
  const slides = history ? chapters : productSlides
  const count = slides.length
  const move = (step: number) => setIndex((i) => (i + step + count) % count)
  const item = slides[index]
  return (
    <section
      id={history ? 'historia' : 'produtos'}
      className="slider3"
      aria-label={history ? 'Nossa história' : 'Produtos em destaque'}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') move(-1)
        if (e.key === 'ArrowRight') move(1)
      }}
      onTouchStart={(e) => (start.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        const dx = start.current - e.changedTouches[0].clientX
        if (Math.abs(dx) > 55) move(Math.sign(dx))
      }}
    >
      <img loading="lazy" src={'/img/' + item.image + '.webp'} alt={'caption' in item ? item.caption : item.alt} />
      <div aria-live="polite">
        <div className="slideCopy3">
          {slides.map((slide, i) => (
            <div key={slide.label} aria-hidden={i !== index}>
              <strong className="tag3">
                {history ? 'Nossa história · ' : ''}
                {slide.label}
              </strong>
              <h2>{slide.title}</h2>
              <p>{'text' in slide ? slide.text : slide.copy}</p>
              {'action' in slide && <a href={whatsapp}>{slide.action} →</a>}
            </div>
          ))}
        </div>
        <div className="controls3">
          <button aria-label="Anterior" onClick={() => move(-1)}>
            ←
          </button>
          {index + 1} / {count}
          <button aria-label="Próximo" onClick={() => move(1)}>
            →
          </button>
        </div>
      </div>
    </section>
  )
}
