// Zvoki potez, sestavljeni v brskalniku (brez zvočnih datotek). Izklop je v glavi strani.
// Udarec = kratek šum skozi filter (dotik lesa) + nizek ton (teža figure).
const KEY = "zvok"
const WOOD = { noise: 1100, q: 1.1, dur: 0.045, body: 190, bodyDur: 0.08, tone: 0.5 }
const VOLUME = 0.32
let ctx = null
export const soundOn = () => localStorage.getItem(KEY) !== "off"
export function toggleSound() {
  localStorage.setItem(KEY, soundOn() ? "off" : "on")
  return soundOn()
}

function fade(c, at, dur, volume) {
  const g = c.createGain()
  g.gain.setValueAtTime(0.0001, at)
  g.gain.exponentialRampToValueAtTime(volume, at + 0.003)   // brez poka na začetku
  g.gain.exponentialRampToValueAtTime(0.0001, at + dur)
  g.connect(c.destination)
  return g
}

function knock(c, at, strength = 1, pitch = 1) {
  const k = WOOD, n = Math.ceil(c.sampleRate * k.dur), buf = c.createBuffer(1, n, c.sampleRate), data = buf.getChannelData(0)
  for (let i = 0; i < n; i++) data[i] = Math.random() * 2 - 1
  const src = c.createBufferSource(), f = c.createBiquadFilter()
  src.buffer = buf
  f.type = "bandpass"; f.frequency.value = k.noise * pitch; f.Q.value = k.q
  src.connect(f).connect(fade(c, at, k.dur, VOLUME * strength))
  src.start(at)
  const o = c.createOscillator()
  o.frequency.setValueAtTime(k.body * pitch, at)
  o.frequency.exponentialRampToValueAtTime(k.body * pitch * 0.7, at + k.bodyDur)
  o.connect(fade(c, at, k.bodyDur, VOLUME * k.tone * strength))
  o.start(at); o.stop(at + k.bodyDur)
}
function chime(c, at, freq, volume = 0.05, dur = 0.35) {
  const o = c.createOscillator()
  o.frequency.value = freq
  o.connect(fade(c, at, dur, volume))
  o.start(at); o.stop(at + dur)
}

// what: move | capture | check | end. c je lahko tudi OfflineAudioContext (preverjanje).
export function play(c, what) {
  const at = c.currentTime + 0.005
  knock(c, at, what === "capture" ? 1.15 : 0.9)
  if (what === "capture") knock(c, at + 0.055, 0.7, 0.8)
  if (what === "check") chime(c, at + 0.04, 660, 0.04, 0.25)
  if (what === "end") { chime(c, at + 0.06, 392); chime(c, at + 0.18, 523, 0.05, 0.5) }
}

export function playSound(what) {
  if (!soundOn() || !globalThis.AudioContext) return
  ctx ??= new AudioContext()
  if (ctx.state === "suspended") ctx.resume()
  play(ctx, what)
}
export function moveSound(mv) {
  if (mv) playSound(mv.san.includes("#") ? "end" : mv.san.includes("+") ? "check" : mv.captured ? "capture" : "move")
}
