import { useMemo } from 'react'

// Twinkling background stars + slow floating sparkles
export default function Sky() {
  const stars = useMemo(
    () =>
      Array.from({ length: 70 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        top: Math.random() * 100,
        size: 1 + Math.random() * 2.5,
        delay: Math.random() * 5,
        dur: 2 + Math.random() * 4,
      })),
    []
  )
  const floaters = useMemo(
    () =>
      Array.from({ length: 12 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 12,
        dur: 12 + Math.random() * 10,
        glyph: ['✦', '✿', '❀', '✧', '♡'][i % 5],
        size: 12 + Math.random() * 14,
      })),
    []
  )

  return (
    <div className="sky" aria-hidden="true">
      <div className="sky-glow" />
      {stars.map((s) => (
        <span
          key={s.id}
          className="bg-star"
          style={{
            left: `${s.left}%`,
            top: `${s.top}%`,
            width: s.size,
            height: s.size,
            animationDelay: `${s.delay}s`,
            animationDuration: `${s.dur}s`,
          }}
        />
      ))}
      {floaters.map((f) => (
        <span
          key={f.id}
          className="floater"
          style={{
            left: `${f.left}%`,
            fontSize: f.size,
            animationDelay: `${f.delay}s`,
            animationDuration: `${f.dur}s`,
          }}
        >
          {f.glyph}
        </span>
      ))}
    </div>
  )
}
