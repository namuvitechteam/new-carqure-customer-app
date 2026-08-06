// Recolors Lottie JSONs into the CarQure palette.
// Blues -> brand purple (258deg), strong warm accents -> purple-light (246deg),
// greens -> brand emerald (160deg). Neutrals and skin tones are left alone.
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { join, basename } from 'node:path'

const SRC = 'src/assets/lottie'
const OUT = 'src/assets/lottie/branded'

function rgbToHsl(r, g, b) {
  const max = Math.max(r, g, b)
  const min = Math.min(r, g, b)
  const l = (max + min) / 2
  if (max === min) return [0, 0, l]
  const d = max - min
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min)
  let h
  switch (max) {
    case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break
    case g: h = ((b - r) / d + 2) / 6; break
    default: h = ((r - g) / d + 4) / 6
  }
  return [h * 360, s, l]
}

function hslToRgb(h, s, l) {
  h /= 360
  if (s === 0) return [l, l, l]
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s
  const p = 2 * l - q
  const hue = (t) => {
    if (t < 0) t += 1
    if (t > 1) t -= 1
    if (t < 1 / 6) return p + (q - p) * 6 * t
    if (t < 1 / 2) return q
    if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6
    return p
  }
  return [hue(h + 1 / 3), hue(h), hue(h - 1 / 3)]
}

// Hue/saturation of the exact brand color #5a2ae7 (h=255, s=0.80) — used for
// both the car body and, at a darker lightness, the mechanics' uniforms, so
// the two read as one coordinated palette rather than two different purples.
const BRAND_HUE = 255
const BRAND_SAT = 0.8

function remap(r, g, b) {
  const [h, s, l] = rgbToHsl(r, g, b)

  if (s < 0.18) {
    // Achromatic (grey/silver) car-body panels must never render grey —
    // push light-to-mid greys into brand purple while preserving the
    // original lightness so shading/highlights are kept intact. Near-black
    // and near-white (outlines, tires, tools, page background) are left
    // alone so we don't tint every neutral in the scene.
    if (l >= 0.5 && l <= 0.92) return hslToRgb(BRAND_HUE, BRAND_SAT, l)
    return null
  }
  // skin tones: warm hue at moderate saturation, OR any light warm tone
  // (faces/hands like #ffdaa6 are fully saturated but light — protect those too,
  //  so faces stay light and necks keep their darker shade from the source art)
  if (h >= 8 && h <= 45 && (l > 0.6 || (s < 0.72 && l > 0.35))) return null
  let target = null
  let lightness = l
  if (h >= 175 && h <= 275) {
    if (l >= 0.45) {
      // light/mid blues = window glass -> airy light blue
      target = [204, Math.min(Math.max(s, 0.45), 0.65)]
      lightness = Math.min(l * 1.12, 0.88)
    } else {
      // dark blues = uniforms/shadows -> brand purple (same hue as the car)
      target = [BRAND_HUE, Math.min(Math.max(s, 0.55), 0.82)]
    }
  } else if ((h < 55 || h > 330) && s >= 0.6) target = [246, Math.min(Math.max(s, 0.6), 0.85)]
  else if (h >= 75 && h < 175 && s >= 0.35) target = [160, Math.min(Math.max(s, 0.5), 0.7)]
  if (!target) return null
  return hslToRgb(target[0], target[1], lightness)
}

function looksLikeColor(arr) {
  return (
    Array.isArray(arr) &&
    (arr.length === 3 || arr.length === 4) &&
    arr.every((v) => typeof v === 'number' && v >= 0 && v <= 1)
  )
}

let hits = 0

function processColorArray(arr) {
  const mapped = remap(arr[0], arr[1], arr[2])
  if (mapped) {
    arr[0] = mapped[0]
    arr[1] = mapped[1]
    arr[2] = mapped[2]
    hits++
  }
}

function processGradientStops(arr) {
  // gradient "k": [pos, r, g, b, pos, r, g, b, ...] (may have trailing alpha stops)
  for (let i = 0; i + 3 < arr.length; i += 4) {
    const [r, g, b] = [arr[i + 1], arr[i + 2], arr[i + 3]]
    if ([r, g, b].every((v) => typeof v === 'number' && v >= 0 && v <= 1)) {
      const mapped = remap(r, g, b)
      if (mapped) {
        arr[i + 1] = mapped[0]
        arr[i + 2] = mapped[1]
        arr[i + 3] = mapped[2]
        hits++
      }
    }
  }
}

function walk(node, parentKey) {
  if (Array.isArray(node)) {
    node.forEach((child) => walk(child, parentKey))
    return
  }
  if (node === null || typeof node !== 'object') return

  // solid fills / strokes: { "ty":"fl"|"st", "c": {"a":0,"k":[r,g,b,a]} }
  if ((node.ty === 'fl' || node.ty === 'st') && node.c) {
    const k = node.c.k
    if (looksLikeColor(k)) processColorArray(k)
    else if (Array.isArray(k)) {
      // animated color keyframes: [{s:[r,g,b,a], e:[...]}, ...]
      k.forEach((kf) => {
        if (kf && looksLikeColor(kf.s)) processColorArray(kf.s)
        if (kf && looksLikeColor(kf.e)) processColorArray(kf.e)
      })
    }
  }

  // gradient fills / strokes
  if ((node.ty === 'gf' || node.ty === 'gs') && node.g && node.g.k) {
    const gk = node.g.k
    if (Array.isArray(gk.k) && gk.k.every((v) => typeof v === 'number')) processGradientStops(gk.k)
    else if (Array.isArray(gk.k)) {
      gk.k.forEach((kf) => {
        if (kf && Array.isArray(kf.s)) processGradientStops(kf.s)
        if (kf && Array.isArray(kf.e)) processGradientStops(kf.e)
      })
    }
  }

  // solid color layers: "sc":"#rrggbb"
  if (typeof node.sc === 'string' && /^#[0-9a-fA-F]{6}$/.test(node.sc)) {
    const r = parseInt(node.sc.slice(1, 3), 16) / 255
    const g = parseInt(node.sc.slice(3, 5), 16) / 255
    const b = parseInt(node.sc.slice(5, 7), 16) / 255
    const mapped = remap(r, g, b)
    if (mapped) {
      node.sc =
        '#' +
        mapped
          .map((v) =>
            Math.round(v * 255)
              .toString(16)
              .padStart(2, '0')
          )
          .join('')
      hits++
    }
  }

  Object.entries(node).forEach(([key, value]) => walk(value, key))
}

mkdirSync(OUT, { recursive: true })

const files = readdirSync(SRC).filter((f) => f.endsWith('.json'))
for (const file of files) {
  hits = 0
  const data = JSON.parse(readFileSync(join(SRC, file), 'utf8'))
  walk(data)
  writeFileSync(join(OUT, basename(file)), JSON.stringify(data))
  console.log(`${file}: ${hits} colors remapped`)
}
console.log('done')
