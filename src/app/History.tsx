'use client'
import { useState } from 'react'
import { chapters } from './content'
export function History() {
  const [current, setCurrent] = useState(0)
  const chapter = chapters[current]
  return (
    <section id="historia" className="history">
      <div className="wrap">
        <p className="kicker">Memória da Agroelho</p>
        <h2>Uma história de bairro.</h2>
        <div className="tabs" aria-label="Capítulos da nossa história">
          {chapters.map((c, i) => (
            <button type="button" aria-pressed={i === current} key={c.label} onClick={() => setCurrent(i)}>
              {c.label}
            </button>
          ))}
        </div>
        <div className="chapter" aria-live="polite">
          <figure>
            <img src={'/img/' + chapter.image + '.webp'} alt={chapter.caption} />
            <figcaption>{chapter.caption}</figcaption>
          </figure>
          <div>
            <p className="kicker">{chapter.label}</p>
            <h3>{chapter.title}</h3>
            <p>{chapter.text}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
