// Recolors the real Chennai area-locator map (Wikimedia Commons, CC BY-SA 3.0)
// into a colorful, on-brand palette while keeping its actual cartography —
// coastline, roads, water, metro lines are the genuine geographic layers,
// just retinted. Source: src/assets/chennai-map.svg (unmodified original).
import { readFileSync, writeFileSync } from 'node:fs'

const src = readFileSync('src/assets/chennai-map.svg', 'utf8')

const REPLACEMENTS = {
  '#D1D3D4': '#E4D9FF', // Chennai City landmass -> pale brand-purple tint
  '#E7E7E8': '#F5F1FF', // wider Metropolitan Area -> even paler purple tint
  '#B9C0D2': '#38BDF8', // water bodies -> vivid sky blue
  '#9EB092': '#34D399', // greenery -> brand emerald
  '#9ECF75': '#22C55E', // greenery (variant)
  '#6BBE45': '#16A34A', // greenery (variant)
  '#EE2A69': '#EC4899', // major road arteries -> brand-harmonized pink
  '#EBDF64': '#FBBF24', // minor road arteries -> amber
  '#4553A4': '#5A2AE7', // metro rail lines -> exact brand purple
  '#636466': '#0D1626' // legend/icon ink -> brand navy
}

let out = src
for (const [from, to] of Object.entries(REPLACEMENTS)) {
  out = out.split(from).join(to)
}

writeFileSync('src/assets/chennai-map-branded.svg', out)
console.log('Chennai map recolored ->', 'src/assets/chennai-map-branded.svg')
