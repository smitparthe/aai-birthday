// Real sky calculation + drawing for a given date, place and time.
// Stars come from the Yale/Hipparcos bright-star catalogue (via d3-celestial data),
// Sun / Moon / planets are calculated with astronomy-engine.
import * as A from 'astronomy-engine'
import data from '../data/skydata.json'
import { config } from '../config.js'

const cfg = config.birthSky
const D2R = Math.PI / 180
const TAU = Math.PI * 2
const LAT = cfg.lat * D2R
const observer = new A.Observer(cfg.lat, cfg.lon, cfg.elevation)

export const dateAt = (hour) =>
  new Date(Date.UTC(cfg.date.year, cfg.date.month - 1, cfg.date.day) + hour * 3600e3 - cfg.tzMinutes * 60e3)

// --- precess catalogue (J2000) coordinates to the date of birth -------------
const T = (dateAt(12).getTime() - Date.UTC(2000, 0, 1, 12)) / (365.25 * 86400e3)
function precess(ra, dec) {
  const r = ra * D2R
  const d = dec * D2R
  const m = 0.012811
  const n = 0.005567
  const t = Math.abs(Math.tan(d)) > 20 ? 0 : Math.tan(d)
  return [(((ra + (m + n * Math.sin(r) * t) * T) % 360) + 360) % 360, dec + n * Math.cos(r) * T]
}

const STARS = data.stars.map(([id, ra, dec, mag, bv]) => {
  const [r, d] = precess(ra, dec)
  return { id, ra: r, dec: d, mag, bv }
})
const STAR_BY_ID = new Map(STARS.map((s) => [s.id, s]))
const LINES = data.lines.map((l) => l.map(([ra, dec]) => precess(ra, dec)))
const MW = data.mw.map((ring) => ring.map(([ra, dec]) => precess(ra, dec)))
const LABELS = data.labels
  .filter((l) => Number(l[3]) <= 2)
  .map(([name, ra, dec]) => ({ name, pos: precess(ra, dec) }))

// --- astronomy helpers ------------------------------------------------------
function altAz(ra, dec, lst) {
  const H = (lst - ra) * D2R
  const d = dec * D2R
  const sinAlt = Math.sin(LAT) * Math.sin(d) + Math.cos(LAT) * Math.cos(d) * Math.cos(H)
  const alt = Math.asin(sinAlt)
  const az = Math.atan2(-Math.cos(d) * Math.sin(H), Math.sin(d) * Math.cos(LAT) - Math.cos(d) * Math.sin(LAT) * Math.cos(H))
  return [alt, (az + TAU) % TAU]
}

function bodyAltAz(name, date) {
  const eq = A.Equator(name, date, observer, true, true)
  const hz = A.Horizon(date, observer, eq.ra, eq.dec, 'normal')
  return { alt: hz.altitude * D2R, az: hz.azimuth * D2R }
}

const PLANETS = ['Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn']

let cache = { hour: NaN, frame: null }
export function computeFrame(hour) {
  if (cache.hour === hour) return cache.frame
  const date = dateAt(hour)
  const lst = (((A.SiderealTime(date) * 15 + cfg.lon) % 360) + 360) % 360
  const sun = bodyAltAz('Sun', date)
  const moon = bodyAltAz('Moon', date)
  const moonFrac = A.Illumination('Moon', date).phase_fraction
  const moonAngle = A.MoonPhase(date)
  const planets = PLANETS.map((n) => ({ name: n, ...bodyAltAz(n, date) }))
  const frame = { date, lst, sun, moon, moonFrac, waxing: moonAngle < 180, moonAngle, planets }
  cache = { hour, frame }
  return frame
}

export function phaseName(angle) {
  const a = (angle + 360) % 360
  if (a < 11.25 || a >= 348.75) return 'New Moon'
  if (a < 78.75) return 'Waxing Crescent'
  if (a < 101.25) return 'First Quarter'
  if (a < 168.75) return 'Waxing Gibbous'
  if (a < 191.25) return 'Full Moon'
  if (a < 258.75) return 'Waning Gibbous'
  if (a < 281.25) return 'Last Quarter'
  return 'Waning Crescent'
}

const fmtIST = (date) => {
  const t = new Date(date.getTime() + cfg.tzMinutes * 60e3)
  let h = t.getUTCHours()
  const m = String(t.getUTCMinutes()).padStart(2, '0')
  const ap = h >= 12 ? 'PM' : 'AM'
  h = h % 12 || 12
  return `${h}:${m} ${ap}`
}
export const formatHour = (hour) => {
  const total = Math.round(hour * 60)
  let h = Math.floor(total / 60) % 24
  const m = String(total % 60).padStart(2, '0')
  const ap = h >= 12 ? 'PM' : 'AM'
  h = h % 12 || 12
  return `${h}:${m} ${ap}`
}

// Facts about the date that never change with the slider
export function nightFacts() {
  const d0 = dateAt(0)
  const set = A.SearchRiseSet('Sun', observer, -1, d0, 1)
  const rise = A.SearchRiseSet('Sun', observer, +1, d0, 1)
  const full = A.SearchMoonPhase(180, dateAt(12), 5)
  const birthMoon = A.Illumination('Moon', dateAt(22))
  return {
    sunset: set ? fmtIST(set.date) : null,
    sunrise: rise ? fmtIST(rise.date) : null,
    fullMoon: full ? new Date(full.date.getTime() + cfg.tzMinutes * 60e3) : null,
    moonPercent: Math.round(birthMoon.phase_fraction * 100),
  }
}

// --- drawing ----------------------------------------------------------------
const lerp = (a, b, t) => a + (b - a) * t
const clamp = (v, a, b) => Math.min(b, Math.max(a, v))
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))
const mix = (c1, c2, t) => {
  const a = hex(c1)
  const b = hex(c2)
  return `rgb(${a.map((v, i) => Math.round(lerp(v, b[i], t))).join(',')})`
}
// [sun altitude in degrees, zenith colour, horizon colour]
const SKY_KEYS = [
  [-18, '#070418', '#1b0f3d'],
  [-12, '#0d0b2e', '#2b1856'],
  [-6, '#1a1f5c', '#8a3f78'],
  [-1, '#2b3f8f', '#ff8a6b'],
  [6, '#4a8fe0', '#ffc98a'],
  [20, '#3d8ee8', '#a9d6ff'],
]
function skyColors(sunAltDeg) {
  if (sunAltDeg <= SKY_KEYS[0][0]) return [SKY_KEYS[0][1], SKY_KEYS[0][2]]
  for (let i = 0; i < SKY_KEYS.length - 1; i++) {
    const [a, z1, h1] = SKY_KEYS[i]
    const [b, z2, h2] = SKY_KEYS[i + 1]
    if (sunAltDeg <= b) {
      const t = (sunAltDeg - a) / (b - a)
      return [mix(z1, z2, t), mix(h1, h2, t)]
    }
  }
  const last = SKY_KEYS[SKY_KEYS.length - 1]
  return [last[1], last[2]]
}

function bvColor(bv) {
  if (bv < 0) return '#b4ceff'
  if (bv < 0.35) return '#eaf0ff'
  if (bv < 0.8) return '#fff4d6'
  if (bv < 1.2) return '#ffd7a0'
  return '#ffb98a'
}

// stereographic projection of the dome, zenith in the centre, E on the left (looking up)
function project(alt, az, cx, cy, R) {
  const z = Math.min(170, 90 - (alt * 180) / Math.PI)
  const r = R * Math.tan((z * D2R) / 2)
  return [cx - r * Math.sin(az), cy - r * Math.cos(az)]
}

function drawMoon(ctx, x, y, r, frac, waxing) {
  const glow = ctx.createRadialGradient(x, y, r * 0.8, x, y, r * 3.4)
  glow.addColorStop(0, 'rgba(255,248,220,0.45)')
  glow.addColorStop(1, 'rgba(255,248,220,0)')
  ctx.fillStyle = glow
  ctx.beginPath()
  ctx.arc(x, y, r * 3.4, 0, TAU)
  ctx.fill()
  ctx.save()
  ctx.translate(x, y)
  if (!waxing) ctx.scale(-1, 1)
  ctx.fillStyle = 'rgba(60,60,95,0.85)'
  ctx.beginPath()
  ctx.arc(0, 0, r, 0, TAU)
  ctx.fill()
  const rx = r * Math.abs(2 * frac - 1)
  ctx.fillStyle = '#fff6d6'
  ctx.beginPath()
  ctx.arc(0, 0, r, -Math.PI / 2, Math.PI / 2, false)
  if (frac > 0.5) ctx.ellipse(0, 0, rx, r, 0, Math.PI / 2, Math.PI * 1.5, false)
  else ctx.ellipse(0, 0, rx, r, 0, Math.PI / 2, -Math.PI / 2, true)
  ctx.fill()
  ctx.restore()
}

function glowDot(ctx, x, y, rad, color, glowScale = 4, alpha = 1) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, rad * glowScale)
  g.addColorStop(0, color)
  g.addColorStop(0.25, color)
  g.addColorStop(1, 'rgba(255,255,255,0)')
  ctx.globalAlpha = alpha
  ctx.fillStyle = g
  ctx.beginPath()
  ctx.arc(x, y, rad * glowScale, 0, TAU)
  ctx.fill()
  ctx.globalAlpha = 1
}

/**
 * Draws the sky. Returns the screen positions of the tappable targets.
 * st = { hour, lit:Set<string>, current:string|null, showNames:boolean, now:number }
 */
export function drawSky(ctx, S, st) {
  const f = computeFrame(st.hour)
  const cx = S / 2
  const cy = S / 2
  const R = S / 2 - 24
  const k = R / 260
  const sunDeg = (f.sun.alt * 180) / Math.PI
  const nf = clamp((-sunDeg - 3) / 12, 0, 1) // how dark enough to see stars (0..1)

  ctx.clearRect(0, 0, S, S)

  // outer decoration ring
  ctx.save()
  ctx.strokeStyle = 'rgba(255,211,110,0.55)'
  ctx.lineWidth = 1.5
  ctx.beginPath()
  ctx.arc(cx, cy, R + 7, 0, TAU)
  ctx.stroke()
  for (let i = 0; i < 72; i++) {
    const a = (i / 72) * TAU
    const long = i % 6 === 0
    ctx.strokeStyle = long ? 'rgba(255,211,110,0.7)' : 'rgba(255,211,110,0.3)'
    ctx.beginPath()
    ctx.moveTo(cx + Math.cos(a) * (R + 7), cy + Math.sin(a) * (R + 7))
    ctx.lineTo(cx + Math.cos(a) * (R + (long ? 14 : 11)), cy + Math.sin(a) * (R + (long ? 14 : 11)))
    ctx.stroke()
  }
  ctx.restore()

  // sky dome
  ctx.save()
  ctx.beginPath()
  ctx.arc(cx, cy, R, 0, TAU)
  ctx.clip()
  const [zen, hor] = skyColors(sunDeg)
  const bg = ctx.createRadialGradient(cx, cy, 0, cx, cy, R)
  bg.addColorStop(0, zen)
  bg.addColorStop(0.65, zen)
  bg.addColorStop(1, hor)
  ctx.fillStyle = bg
  ctx.fillRect(0, 0, S, S)

  // Milky Way
  if (nf > 0) {
    ctx.fillStyle = `rgba(190,180,255,${0.035 * nf})`
    for (const ring of MW) {
      ctx.beginPath()
      ring.forEach(([ra, dec], i) => {
        const [alt, az] = altAz(ra, dec, f.lst)
        const [x, y] = project(alt, az, cx, cy, R)
        if (i === 0) ctx.moveTo(x, y)
        else ctx.lineTo(x, y)
      })
      ctx.closePath()
      ctx.fill()
    }
  }

  // constellation lines
  if (nf > 0) {
    ctx.strokeStyle = `rgba(190,200,255,${0.2 * nf})`
    ctx.lineWidth = 1
    ctx.beginPath()
    for (const line of LINES) {
      line.forEach(([ra, dec], i) => {
        const [alt, az] = altAz(ra, dec, f.lst)
        const [x, y] = project(alt, az, cx, cy, R)
        if (i === 0) ctx.moveTo(x, y)
        else ctx.lineTo(x, y)
      })
    }
    ctx.stroke()
  }

  // stars
  if (nf > 0) {
    for (const s of STARS) {
      const [alt, az] = altAz(s.ra, s.dec, f.lst)
      if (alt < -0.02) continue
      const [x, y] = project(alt, az, cx, cy, R)
      const ext = clamp(0.35 + (alt * 180) / Math.PI / 14, 0.35, 1)
      const rad = (0.55 + (5.2 - s.mag) * 0.55) * Math.max(0.7, k)
      const col = bvColor(s.bv)
      if (s.mag < 2) glowDot(ctx, x, y, rad, col, 3.2, 0.55 * nf * ext)
      ctx.globalAlpha = nf * ext
      ctx.fillStyle = col
      ctx.beginPath()
      ctx.arc(x, y, rad, 0, TAU)
      ctx.fill()
      ctx.globalAlpha = 1
    }
  }

  // Sun
  if (sunDeg > -4) {
    const [x, y] = project(f.sun.alt, f.sun.az, cx, cy, R)
    glowDot(ctx, x, y, 9 * k, '#fff1b0', 6, 0.95)
  }

  // planets
  const planetPos = {}
  for (const p of f.planets) {
    if (p.alt < 0.01 || (sunDeg > -2 && p.name !== 'Venus' && p.name !== 'Jupiter')) continue
    const [x, y] = project(p.alt, p.az, cx, cy, R)
    planetPos[p.name] = { x, y, alt: p.alt }
    const bright = p.name === 'Jupiter' || p.name === 'Venus'
    ctx.globalAlpha = Math.max(nf, bright ? 0.7 : 0)
    glowDot(ctx, x, y, (bright ? 3.4 : 2.4) * Math.max(0.8, k), p.name === 'Mars' ? '#ff9b73' : p.name === 'Saturn' ? '#ffe3a1' : '#fff5d0', 3.6, 0.9)
    ctx.globalAlpha = 1
  }

  // Moon
  const moonShown = f.moon.alt > 0.01
  let moonXY = null
  if (moonShown) {
    const [x, y] = project(f.moon.alt, f.moon.az, cx, cy, R)
    moonXY = { x, y }
    drawMoon(ctx, x, y, 13 * Math.max(0.8, k), f.moonFrac, f.waxing)
  }

  // constellation names
  if (st.showNames && nf > 0.3) {
    ctx.fillStyle = `rgba(200,210,255,${0.6 * nf})`
    ctx.font = `500 ${Math.round(11 * Math.max(0.9, k))}px Fredoka, system-ui, sans-serif`
    ctx.textAlign = 'center'
    for (const l of LABELS) {
      const [alt, az] = altAz(l.pos[0], l.pos[1], f.lst)
      if (alt < 0.12) continue
      const [x, y] = project(alt, az, cx, cy, R)
      ctx.fillText(l.name, x, y)
    }
  }

  // tappable targets
  const targets = []
  config.birthSky.targets.forEach((t, i) => {
    let pos = null
    if (t.kind === 'moon') pos = moonXY && { ...moonXY, alt: f.moon.alt }
    else if (t.kind === 'planet') pos = planetPos[t.body]
    else {
      const s = STAR_BY_ID.get(t.hip)
      if (s) {
        const [alt, az] = altAz(s.ra, s.dec, f.lst)
        if (alt > 0.03 && nf > 0.15) {
          const [x, y] = project(alt, az, cx, cy, R)
          pos = { x, y, alt }
        }
      }
    }
    if (!pos) return
    const lit = st.lit.has(t.id)
    const pulse = 0.5 + 0.5 * Math.sin(st.now / 420 + i * 1.3)
    const base = t.kind === 'moon' ? 19 * Math.max(0.8, k) : 9 * Math.max(0.85, k)
    ctx.save()
    ctx.lineWidth = lit ? 2 : 1.5
    ctx.strokeStyle = lit ? 'rgba(255,211,110,0.95)' : `rgba(255,255,255,${0.35 + 0.45 * pulse})`
    ctx.beginPath()
    ctx.arc(pos.x, pos.y, base + (lit ? 4 : 3 + pulse * 5), 0, TAU)
    ctx.stroke()
    if (lit) glowDot(ctx, pos.x, pos.y, 4 * k + 2, '#ffd36e', 3.2, 0.5)
    if (st.current === t.id) {
      ctx.strokeStyle = 'rgba(255,159,192,0.95)'
      ctx.setLineDash([4, 4])
      ctx.beginPath()
      ctx.arc(pos.x, pos.y, base + 12, 0, TAU)
      ctx.stroke()
    }
    ctx.restore()
    if (st.current === t.id) {
      // label sits just outside the ring, pointing away from the zenith, kept inside the canvas
      let dx = pos.x - cx
      let dy = pos.y - cy
      const len = Math.hypot(dx, dy) || 1
      dx /= len
      dy /= len
      const lx = clamp(pos.x + dx * (base + 20), 44, S - 44)
      const ly = clamp(pos.y + dy * (base + 20), 16, S - 8)
      ctx.fillStyle = '#fff6fb'
      ctx.font = `600 ${Math.round(12 * Math.max(0.95, k))}px Fredoka, "Noto Sans Devanagari", system-ui, sans-serif`
      ctx.textAlign = 'center'
      ctx.shadowColor = 'rgba(0,0,0,0.95)'
      ctx.shadowBlur = 6
      ctx.fillText(t.name, lx, ly)
      ctx.shadowBlur = 0
    }
    targets.push({ id: t.id, x: pos.x, y: pos.y })
  })
  ctx.restore()

  // horizon edge + compass letters
  ctx.strokeStyle = 'rgba(255,255,255,0.35)'
  ctx.lineWidth = 1
  ctx.beginPath()
  ctx.arc(cx, cy, R, 0, TAU)
  ctx.stroke()
  ctx.fillStyle = '#ffd36e'
  ctx.font = `600 ${Math.round(13 * Math.max(0.9, k))}px Fredoka, system-ui, sans-serif`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  const L = R + 19
  ctx.fillText('N', cx, cy - L)
  ctx.fillText('S', cx, cy + L)
  ctx.fillText('E', cx - L, cy)
  ctx.fillText('W', cx + L, cy)
  ctx.textBaseline = 'alphabetic'

  return { targets, frame: f }
}
