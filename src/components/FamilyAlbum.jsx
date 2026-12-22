import { useEffect, useRef, useState } from 'react'
import { config } from '../config.js'
import Photo from './Photo.jsx'

export default function FamilyAlbum({ onNext }) {
  const { heading, hint, photos, done } = config.family
  const [open, setOpen] = useState(null)
  const [seen, setSeen] = useState(() => new Set())
  const touchX = useRef(null)

  const show = (i) => {
    const n = (i + photos.length) % photos.length
    setOpen(n)
    setSeen((prev) => new Set(prev).add(n))
  }

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(null)
      if (open !== null && e.key === 'ArrowRight') show(open + 1)
      if (open !== null && e.key === 'ArrowLeft') show(open - 1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  const onTouchEnd = (e) => {
    if (touchX.current === null) return
    const dx = e.changedTouches[0].clientX - touchX.current
    touchX.current = null
    if (Math.abs(dx) > 50) show(open + (dx < 0 ? 1 : -1))
  }

  const m = open !== null ? photos[open] : null

  return (
    <section className="scene family">
      <h2 className="heading">{heading}</h2>
      <p className="hint">
        {hint} · {seen.size}/{photos.length}
      </p>

      <div className="wall">
        {photos.map((p, i) => (
          <button
            key={i}
            className={`tile ${seen.has(i) ? 'seen' : ''}`}
            style={{ '--rot': `${i % 2 ? 1.8 : -1.8}deg`, animationDelay: `${i * 0.12}s` }}
            onClick={() => show(i)}
            aria-label={`Open photo: ${p.title}`}
          >
            <Photo src={p.photo} alt={p.title} className="tile-img" />
            <span className="tile-cap">{p.title}</span>
          </button>
        ))}
      </div>

      <button className="btn pop" onClick={onNext}>
        {done}
      </button>

      {m && (
        <div className="modal-backdrop" onClick={() => setOpen(null)}>
          <div
            className="polaroid"
            onClick={(e) => e.stopPropagation()}
            onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
            onTouchEnd={onTouchEnd}
            role="dialog"
            aria-modal="true"
            key={open}
          >
            <button className="close" onClick={() => setOpen(null)} aria-label="Close">
              ✕
            </button>
            <Photo src={m.photo} alt={m.title} className="polaroid-img" />
            <h3>{m.title}</h3>
            <p>{m.text}</p>
            <div className="pager">
              <button onClick={() => show(open - 1)} aria-label="Previous photo">‹</button>
              <span>
                {open + 1} / {photos.length}
              </span>
              <button onClick={() => show(open + 1)} aria-label="Next photo">›</button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
