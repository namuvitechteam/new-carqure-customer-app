export interface GarageLocation {
  name: string
  lat: number
  lng: number
}

// Real Chennai neighborhoods, spread across North/Central/South/West and the
// OMR-IT corridor, used as illustrative partner-garage pin locations.
export const chennaiGarages: GarageLocation[] = [
  { name: 'Ennore', lat: 13.21, lng: 80.32 },
  { name: 'Tondiarpet', lat: 13.128, lng: 80.286 },
  { name: 'Royapuram', lat: 13.111, lng: 80.295 },
  { name: 'Washermanpet', lat: 13.117, lng: 80.284 },
  { name: 'Manali', lat: 13.169, lng: 80.258 },
  { name: 'Madhavaram', lat: 13.149, lng: 80.222 },
  { name: 'Perambur', lat: 13.111, lng: 80.232 },
  { name: 'Kolathur', lat: 13.12, lng: 80.218 },
  { name: 'Vyasarpadi', lat: 13.115, lng: 80.255 },
  { name: 'Egmore', lat: 13.077, lng: 80.261 },
  { name: 'Purasaiwalkam', lat: 13.089, lng: 80.253 },
  { name: 'Kilpauk', lat: 13.082, lng: 80.238 },
  { name: 'Chetpet', lat: 13.073, lng: 80.243 },
  { name: 'Nungambakkam', lat: 13.06, lng: 80.241 },
  { name: 'Aminjikarai', lat: 13.073, lng: 80.226 },
  { name: 'Anna Nagar', lat: 13.085, lng: 80.21 },
  { name: 'Koyambedu', lat: 13.07, lng: 80.198 },
  { name: 'Vadapalani', lat: 13.05, lng: 80.212 },
  { name: 'T Nagar', lat: 13.041, lng: 80.233 },
  { name: 'Ashok Nagar', lat: 13.036, lng: 80.211 },
  { name: 'Guindy', lat: 13.01, lng: 80.22 },
  { name: 'Saidapet', lat: 13.021, lng: 80.223 },
  { name: 'Mylapore', lat: 13.034, lng: 80.269 },
  { name: 'Alwarpet', lat: 13.034, lng: 80.254 },
  { name: 'Adyar', lat: 13.007, lng: 80.257 },
  { name: 'Besant Nagar', lat: 12.999, lng: 80.267 },
  { name: 'Thiruvanmiyur', lat: 12.983, lng: 80.259 },
  { name: 'Velachery', lat: 12.979, lng: 80.221 },
  { name: 'Perungudi', lat: 12.965, lng: 80.242 },
  { name: 'Neelankarai', lat: 12.955, lng: 80.258 },
  { name: 'Thoraipakkam', lat: 12.941, lng: 80.237 },
  { name: 'Pallikaranai', lat: 12.936, lng: 80.213 },
  { name: 'Sholinganallur', lat: 12.901, lng: 80.227 },
  { name: 'Medavakkam', lat: 12.919, lng: 80.187 },
  { name: 'Chromepet', lat: 12.951, lng: 80.141 },
  { name: 'Pallavaram', lat: 12.968, lng: 80.15 },
  { name: 'Tambaram', lat: 12.922, lng: 80.127 },
  { name: 'Porur', lat: 13.038, lng: 80.158 },
  { name: 'Virugambakkam', lat: 13.052, lng: 80.191 },
  { name: 'Ambattur', lat: 13.114, lng: 80.161 }
]

// Geo-calibration of chennai-map-branded.svg (viewBox 0 0 1344 1808), taken
// from the source file's documented location-map bounds on Wikimedia Commons.
const BOUNDS = { top: 13.295, bottom: 12.844, left: 80.0, right: 80.3575 }

export function toMapPercent({ lat, lng }: GarageLocation) {
  const x = ((lng - BOUNDS.left) / (BOUNDS.right - BOUNDS.left)) * 100
  const y = ((BOUNDS.top - lat) / (BOUNDS.top - BOUNDS.bottom)) * 100
  return { x, y }
}
