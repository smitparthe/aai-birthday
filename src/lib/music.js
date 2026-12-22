// Background music: one looping <audio> element shared by the whole site.
// Browsers only allow sound after a tap, so start() is called from the Enter button.
import { config, asset } from '../config.js'

let audio = null
let started = false
let muted = false
let ducked = false
let failed = false
let fadeTimer = null
const listeners = new Set()

const baseVolume = () => config.music?.volume ?? 0.45
const emit = () => listeners.forEach((fn) => fn({ started, muted, failed }))

function ensure() {
  if (audio || !config.music?.src) return audio
  audio = new Audio(asset(config.music.src))
  audio.loop = true
  audio.preload = 'auto'
  audio.volume = 0
  audio.addEventListener('error', () => {
    failed = true
    emit()
  })
  return audio
}

// iPhones ignore audio.volume (always 1), so fall back to instant mute/unmute there
function canFade(a) {
  const prev = a.volume
  a.volume = 0.5
  const ok = Math.abs(a.volume - 0.5) < 0.01
  a.volume = prev
  return ok
}

function fadeTo(target, ms = 900) {
  const a = audio
  if (!a) return
  clearInterval(fadeTimer)
  if (!canFade(a)) {
    a.muted = target === 0
    return
  }
  a.muted = false
  const from = a.volume
  const steps = 18
  let i = 0
  fadeTimer = setInterval(() => {
    i++
    a.volume = Math.min(1, Math.max(0, from + ((target - from) * i) / steps))
    if (i >= steps) clearInterval(fadeTimer)
  }, ms / steps)
}

const apply = (ms) => fadeTo(muted || ducked ? 0 : baseVolume(), ms)

export const music = {
  start() {
    const a = ensure()
    if (!a || started) return
    started = true
    a.play()
      .then(() => apply(2500))
      .catch(() => {
        failed = true
        started = false
        emit()
      })
    emit()
  },
  toggle() {
    muted = !muted
    apply(500)
    emit()
  },
  duck(on) {
    ducked = on
    apply(700)
  },
  subscribe(fn) {
    listeners.add(fn)
    return () => listeners.delete(fn)
  },
  get state() {
    return { started, muted, failed }
  },
}
