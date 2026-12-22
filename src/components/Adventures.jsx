import { useRef, useState } from 'react'
import { config } from '../config.js'
import Photo from './Photo.jsx'

export default function Adventures({ onNext }) {
  const { heading, hint, photos, done } = config.adventures
  const trackRef = useRef(null)
  const [idx, setIdx] = useState(0)
  const [reachedEnd, setReachedEnd] = useState(false)

  const onScroll = () => {
    const el = trackRef.current
    const card = el.firstElementChild
    if (!card) return
    const step = card.getBoundingClientRect().width + 14
    const i = Math.round(el.scrollLeft / step)
    setIdx(i)
    if (i >= photos.length - 2) setReachedEnd(true)
  }

  const go = (d) => {
    const el = trackRef.current
    const step = el.firstElementChild.getBoundingClientRect().width + 14
    el.scrollBy({ left: d * step, behavior: 'smooth' })
  }

  return (
    <section className="scene adventures">
      <h2 className="heading">{heading}</h2>
      <p className="hint">{hint}</p>

      <div className="carousel">
        <button className="arrow left" onClick={() => go(-1)} aria-label="Previous photo">‹</button>
        <div className="track" ref={trackRef} onScroll={onScroll}>
          {photos.map((p, i) => (
            <figure className="slide" key={i}>
              <Photo src={p.photo} alt={p.caption} className="slide-img" />
              <figcaption>{p.caption}</figcaption>
            </figure>
          ))}
        </div>
        <button className="arrow right" onClick={() => go(1)} aria-label="Next photo">›</button>
      </div>

      <p className="counter">
        {Math.min(idx + 1, photos.length)} / {photos.length}
      </p>

      {reachedEnd && (
        <button className="btn pop" onClick={onNext}>
          {done}
        </button>
      )}
    </section>
  )
}
