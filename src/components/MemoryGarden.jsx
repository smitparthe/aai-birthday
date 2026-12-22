import { useState, useEffect, useRef } from 'react'
import { config } from '../config.js'
import Photo from './Photo.jsx'

export default function MemoryGarden({ onNext }) {
  const { heading, hint, memories, done } = config.garden
  const [open, setOpen] = useState(null)
  const [seen, setSeen] = useState(() => new Set())
  const touchX = useRef(null)

  const show = (i) => {
    const n = (i + memories.length) % memories.length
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

  const all = seen.size === memories.length
  const m = open !== null ? memories[open] : null

  const onTouchEnd = (e) => {
    if (touchX.current === null) return
    const dx = e.changedTouches[0].clientX - touchX.current
    touchX.current = null
    if (Math.abs(dx) > 50) show(open + (dx < 0 ? 1 : -1))
  }

  return (
    <section className="scene garden">
      <h2 className="heading">{heading}</h2>
      <p className="hint">
        {hint} · {seen.size}/{memories.length} bloomed
      </p>

      <div className="flowers">
        {memories.map((mem, i) => (
          <button
            key={i}
            className={`flower ${seen.has(i) ? 'seen' : ''}`}
            style={{ animationDelay: `${i * 0.35}s`, '--h': `${64 + (i % 3) * 20}px` }}
            onClick={() => show(i)}
            aria-label={`Open memory: ${mem.title}`}
          >
            <span className="flower-head">{mem.flower}</span>
            <span className="stem" />
            <span className="leaf leaf-l" />
            <span className="leaf leaf-r" />
          </button>
        ))}
      </div>
      <div className="grass" aria-hidden="true" />

      {all && (
        <button className="btn pop" onClick={onNext}>
          {done}
        </button>
      )}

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
              <button onClick={() => show(open - 1)} aria-label="Previous memory">‹</button>
              <span>
                {open + 1} / {memories.length}
              </span>
              <button onClick={() => show(open + 1)} aria-label="Next memory">›</button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
