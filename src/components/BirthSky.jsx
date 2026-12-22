import { useEffect, useMemo, useRef, useState } from 'react'
import { config } from '../config.js'
import { drawSky, nightFacts, phaseName, formatHour, computeFrame } from '../lib/sky.js'

const cfg = config.birthSky
const startHour = cfg.birthHour ?? cfg.defaultHour

const BODY_LABEL = { Mercury: 'Mercury', Venus: 'Venus', Mars: 'Mars', Jupiter: 'Jupiter', Saturn: 'Saturn' }

function daysSinceBirth() {
  const birth = Date.UTC(cfg.date.year, cfg.date.month - 1, cfg.date.day)
  const today = new Date()
  const now = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate())
  return Math.max(0, Math.round((now - birth) / 86400000))
}

export default function BirthSky({ onNext }) {
  const wrapRef = useRef(null)
  const canvasRef = useRef(null)
  const stRef = useRef({})
  const targetsRef = useRef([])

  const [hour, setHour] = useState(startHour)
  const [playing, setPlaying] = useState(false)
  const [showNames, setShowNames] = useState(false)
  const [lit, setLit] = useState(() => new Set())
  const [current, setCurrent] = useState(null)
  const [size, setSize] = useState(340)

  const facts = useMemo(() => nightFacts(), [])
  const frame = useMemo(() => computeFrame(hour), [hour])
  const total = cfg.targets.length
  const all = lit.size === total
  const cur = cfg.targets.find((t) => t.id === current)

  stRef.current = { hour, lit, current, showNames }

  // responsive size
  useEffect(() => {
    const el = wrapRef.current
    const ro = new ResizeObserver(() => setSize(Math.min(el.clientWidth, 560)))
    ro.observe(el)
    setSize(Math.min(el.clientWidth, 560))
    return () => ro.disconnect()
  }, [])

  // draw loop (~30fps)
  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const dpr = Math.min(window.devicePixelRatio || 1, 2.5)
    canvas.width = size * dpr
    canvas.height = size * dpr
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    let raf
    let last = 0
    const loop = (t) => {
      raf = requestAnimationFrame(loop)
      if (t - last < 33) return
      last = t
      const res = drawSky(ctx, size, { ...stRef.current, now: t })
      targetsRef.current = res.targets
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [size])

  // "play the day" animation
  useEffect(() => {
    if (!playing) return
    const id = setInterval(() => {
      setHour((h) => (h >= 23.9 ? 0 : h + 0.08))
    }, 40)
    return () => clearInterval(id)
  }, [playing])

  const select = (id) => {
    setCurrent(id)
    setLit((prev) => new Set(prev).add(id))
  }

  const pick = (e) => {
    const rect = canvasRef.current.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * size
    const y = ((e.clientY - rect.top) / rect.height) * size
    let best = null
    let bd = 34
    for (const t of targetsRef.current) {
      const d = Math.hypot(t.x - x, t.y - y)
      if (d < bd) {
        bd = d
        best = t
      }
    }
    if (best) select(best.id)
  }

  const moonName = phaseName(frame.moonAngle)
  const above = [
    ...(frame.moon.alt > 0 ? ['Moon'] : []),
    ...frame.planets.filter((p) => p.alt > 0).map((p) => BODY_LABEL[p.name]),
  ]
  const days = daysSinceBirth()
  const fullDate = facts.fullMoon
    ? facts.fullMoon.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', timeZone: 'UTC' })
    : null

  return (
    <section className="scene birthsky">
      <h2 className="heading">{cfg.heading}</h2>
      <p className="place">{cfg.placeLine}</p>
      <p className="hint">{cfg.hint}</p>

      <div className="sky-canvas-wrap" ref={wrapRef}>
        <canvas
          ref={canvasRef}
          style={{ width: size, height: size }}
          onClick={pick}
          aria-label="Map of the night sky on the day Aai was born"
        />
      </div>

      <div className="time-row">
        <button className="chip" onClick={() => setPlaying((p) => !p)}>
          {playing ? '⏸ Pause' : '▶ Watch the sky move'}
        </button>
        <span className="time-label">{formatHour(hour)} IST</span>
        <button
          className="chip"
          onClick={() => {
            setPlaying(false)
            setHour(startHour)
          }}
        >
          🌙 Birth night
        </button>
      </div>
      <input
        className="slider"
        type="range"
        min="0"
        max="24"
        step="0.05"
        value={hour}
        onChange={(e) => {
          setPlaying(false)
          setHour(Number(e.target.value))
        }}
        aria-label="Time of day"
      />
      <label className="toggle">
        <input type="checkbox" checked={showNames} onChange={(e) => setShowNames(e.target.checked)} />
        Show constellation names
      </label>

      <div className="target-chips">
        {cfg.targets.map((t) => (
          <button
            key={t.id}
            className={`chip ${lit.has(t.id) ? 'on' : ''} ${current === t.id ? 'sel' : ''}`}
            onClick={() => select(t.id)}
          >
            {lit.has(t.id) ? '★' : '☆'} {t.name}
          </button>
        ))}
      </div>
      <p className="count">
        {lit.size}/{total} found
      </p>

      <div className="star-message" aria-live="polite">
        {cur ? (
          <>
            <b>
              {cur.name}
              {cur.local ? ` · ${cur.local}` : ''}
            </b>
            <span>{cur.text}</span>
          </>
        ) : (
          <span className="faint">Tap a glowing ring on the map, or a name below…</span>
        )}
      </div>

      <div className="facts">
        <div>
          <span>🌕</span>
          <p>
            Moon: <b>{moonName}</b>, {Math.round(frame.moonFrac * 100)}% lit
            {fullDate && <> · the Full Moon followed on {fullDate}</>}
          </p>
        </div>
        {facts.sunset && (
          <div>
            <span>🌅</span>
            <p>
              Sunset {facts.sunset} · Sunrise {facts.sunrise} (IST)
            </p>
          </div>
        )}
        <div>
          <span>🪐</span>
          <p>Above the horizon now: {above.length ? above.join(', ') : 'only the stars'}</p>
        </div>
        {cfg.showDays && (
          <div>
            <span>✨</span>
            <p>
              That night was <b>{days.toLocaleString('en-IN')}</b> days ago. Every one since has had you in it.
            </p>
          </div>
        )}
      </div>

      {all && (
        <>
          <p className="finished pop">{cfg.finished}</p>
          <button className="btn pop" onClick={onNext}>
            Open your letter 💌
          </button>
        </>
      )}
    </section>
  )
}
