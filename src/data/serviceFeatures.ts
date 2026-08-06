export type IconKey =
  | 'clock' | 'calendar' | 'truck' | 'shield' | 'wrench' | 'palette'
  | 'paintDrop' | 'sticker' | 'percent' | 'gift' | 'sparkle' | 'checkBadge'

export interface FeatureItem {
  name: string
  description: string
}

export interface HighlightItem {
  text: string
  icon: IconKey
}

function pickIcon(text: string): IconKey {
  const t = text.toLowerCase()
  if (t.includes('peel')) return 'sticker'
  if (t.includes('%') || t.includes(' off') || t.includes('discount')) return 'percent'
  if (t.includes('kit') || t.includes('worth') || t.includes('gift')) return 'gift'
  if (t.includes('paint') || t.includes('color') || t.includes('colour')) return 'palette'
  if (t.includes('pickup') || t.includes('drop') || t.includes('deliver')) return 'truck'
  if (t.includes('day') || t.includes('time') || t.includes('quick') || t.includes('hassle')) return 'clock'
  if (t.includes('warranty') || t.includes('guarantee') || t.includes('expert') || t.includes('certified') || t.includes('genuine')) return 'shield'
  if (t.includes('year') || t.includes('month') || t.includes('reminder') || t.includes('validity')) return 'calendar'
  if (t.includes('tool') || t.includes('tech') || t.includes('dent') || t.includes('parts')) return 'wrench'
  if (t.includes('shine') || t.includes('clean') || t.includes('spa') || t.includes('protect')) return 'sparkle'
  return 'checkBadge'
}

function highlights(texts: string[]): HighlightItem[] {
  return texts.map((text) => ({ text, icon: pickIcon(text) }))
}

export const createHighlights = highlights

// Standard highlight set used across most core services on carqure.com.
const STANDARD_HIGHLIGHTS = highlights([
  'Same day delivery',
  'Service reminder every 3,000 km or 3 months',
  'Free pickup and drop service',
  '1 month service warranty'
])

const BODY_PAINT_HIGHLIGHTS = highlights([
  'Original OE recommended paints used',
  'Peel-off guarantee for 3 months',
  'Precise colour matching',
  'High-tech tools used for dent removal',
  'Hassle-free pickup'
])

const AMC_HIGHLIGHTS = highlights([
  'Expert technicians',
  'Genuine parts',
  'Free pickup & drop',
  'Service warranty',
  'One year validity'
])

/**
 * Real content pulled from carqure.com's live service API (whats_included +
 * highlights, per service). ceramic_coating has no feature data in their
 * source at all — a sensible set is authored below for it, noted inline.
 */
export const serviceFeatures: Record<string, { included: FeatureItem[]; highlights: HighlightItem[] }> = {
  instant_service: {
    included: [
      { name: '62-Point Digital Health Check', description: 'Comprehensive system scan for vehicle health issues' },
      { name: 'Engine Oil Top-up (100ml)', description: 'Top-up of engine oil to maintain optimal levels' },
      { name: 'Coolant Top-up (50ml)', description: 'Coolant level top-up to prevent engine overheating' },
      { name: 'Brake Oil Top-up', description: 'Brake oil refill to ensure smooth and safe braking' },
      { name: 'Exterior Wash & Interior Vacuuming', description: 'Exterior car wash with interior vacuuming' },
      { name: 'Tyre Polish', description: 'Tyre polish and dashboard polish for a finishing touch' }
    ],
    highlights: STANDARD_HIGHLIGHTS
  },
  complete_maintenance_service: {
    included: [
      { name: 'Premium Oil Replacement', description: 'Use of premium quality engine oil for better performance' },
      { name: 'Battery Water Top-up', description: 'Topping up battery water to maintain healthy battery levels' },
      { name: 'Exterior Wash & Interior Vacuuming', description: 'Exterior wash and tyre polishing for a showroom finish' },
      { name: 'Complete Health Check — 62 Point', description: 'Advanced diagnostic scan covering all vehicle systems' },
      { name: 'Brake & Coolant Top-up', description: 'Topping up brake oil (25ml) and coolant (100ml) to maintain safety standards' },
      { name: 'Oil Filter Replacement', description: 'Replacement of engine oil filter for cleaner oil flow' },
      { name: 'Air & AC Filter Cleaning', description: 'Cleaning of air and AC filters for improved air quality' }
    ],
    highlights: STANDARD_HIGHLIGHTS
  },
  body_care_services: {
    included: [
      { name: 'Old Paint Scraping', description: 'Complete removal of old paint from the car surface' },
      { name: 'Dent Removal', description: 'Removal of dents and surface imperfections' },
      { name: 'Tinkering & Painting', description: 'Application of anti-rust coating for long-term protection' },
      { name: '100% Colour Matching', description: 'Colour-matched painting for a seamless finish' }
    ],
    highlights: BODY_PAINT_HIGHLIGHTS
  },
  car_ac_service: {
    included: [
      { name: 'Speed & Mode Check', description: 'Testing speed and mode selector functionality' },
      { name: 'Leak Test', description: 'Testing for AC gas leaks to ensure system integrity' },
      { name: 'AC Gas Top-up (R134a)', description: 'Topping up AC gas for cooling efficiency' },
      { name: 'AC Compressor Oil (25ml)', description: 'Adding AC compressor oil for lubrication' },
      { name: 'AC Filter Cleaning', description: 'Cleaning AC filters to improve airflow' },
      { name: 'Compressor Pumping Checkup', description: 'Checking compressor pressure and output performance' }
    ],
    highlights: STANDARD_HIGHLIGHTS
  },
  full_body_restoration: {
    included: [
      { name: 'Old Paint Scraping', description: 'Complete removal of old paint layers' },
      { name: 'Dent Removal', description: 'Restoring dented car panels to their original shape' },
      { name: 'Tinkering & Painting', description: 'Applying anti-rust coating to prevent corrosion' },
      { name: '100% Colour Matching', description: 'Painting the car body with colour-matched paint' }
    ],
    highlights: BODY_PAINT_HIGHLIGHTS
  },
  bumper_repainting: {
    included: [
      { name: 'Old Paint Scraping', description: 'Paint scraping and surface preparation' },
      { name: 'Dent Removal', description: 'Repairing bumpers and minor body damage' },
      { name: 'Tinkering & Painting', description: 'Adhesion coating to improve paint bonding' },
      { name: '100% Colour Matching', description: 'Painting with precision colour matching' }
    ],
    highlights: BODY_PAINT_HIGHLIGHTS
  },
  rat_bite_restoration_checkup: {
    included: [
      { name: 'Comprehensive Underbody Treatment', description: 'High-grade repellent spray applied on the full undercarriage' },
      { name: 'Engine Bay Protection', description: 'Special formulation applied around wiring harness, battery area, firewall and insulation pads' },
      { name: 'Non-Toxic & Vehicle-Safe Chemicals', description: 'Eco-friendly, odor-controlled formulation' },
      { name: 'Long-Lasting Protection', description: 'Effective for 3–6 months, depending on parking and usage conditions' },
      { name: 'Quick & Hassle-Free Application', description: 'No residue, no mess, no downtime' },
      { name: 'Strong Smell Barrier Technology', description: 'Scientifically tested odor & taste deterrents that discourage chewing and nesting' }
    ],
    highlights: STANDARD_HIGHLIGHTS
  },
  repair_job: {
    included: [
      { name: 'Brake Unit Check', description: 'Checks brake pads, discs, calipers, fluid and ABS for noise, vibration or reduced braking' },
      { name: 'Engine Health Check', description: 'Checks engine performance, oil levels, overheating, unusual sounds, leaks and sensor issues' },
      { name: 'Key & Lock System Check', description: 'Inspects key function, lock mechanism, remote battery and central locking/immobilizer issues' },
      { name: 'Suspension Check', description: 'Checks shocks, struts, bushings, joints and alignment for noise, rough ride or instability' },
      { name: 'Electrical & Wiring Check', description: 'Inspects battery, alternator, starter, fuses, wiring, lights and sensor/ECU errors' }
    ],
    highlights: STANDARD_HIGHLIGHTS
  },
  complete_car_detailing: {
    included: [
      { name: 'Exterior Foam Wash & More', description: 'Advanced exterior foam wash for a scratch-free, deep clean, maximizing shine and surface protection' },
      { name: 'Interior Vacuuming', description: 'Thoroughly removes dirt, dust and debris from carpets, seats and crevices for a refreshed interior' },
      { name: 'Exterior Waxing', description: 'Premium exterior waxing provides deep shine, durable paint protection and long-lasting defense' }
    ],
    highlights: []
  },
  car_rubbing_polish: {
    included: [
      { name: 'Seat Scrubbing', description: 'Deeply scrubs seats to remove stubborn stains, dirt and odors for a renewed finish' },
      { name: 'Exterior Foam Wash', description: 'Deep-cleaning foam wash and comprehensive treatment lifts stains and refreshes the exterior' },
      { name: 'Tyre Polish', description: 'High-powered cleaning for a dust-free, refreshed finish' },
      { name: '3M Machine Polishing', description: 'Restores plastic and rubber trim, enhancing depth, protection and a like-new finish' },
      { name: 'Interior Vacuuming', description: 'Professional carpet cleaning deeply extracts stains, dirt and odors for a pristine cabin' }
    ],
    highlights: []
  },
  complete_car_spa: {
    included: [
      { name: 'Floor Mat Cleaning', description: 'Deeply cleans, extracts dirt and sanitizes floor mats, restoring a fresh appearance' },
      { name: 'Interior Vacuuming', description: 'Deeply vacuums all carpets, seats and mats for a meticulously refreshed interior' },
      { name: 'Dashboard Polishing', description: 'Professional polishing restores original luster, protects against UV damage and repels dust' },
      { name: 'Exterior & Interior Foam Wash', description: 'Advanced foam wash for a scratch-free, deep clean, maximizing shine and surface protection' },
      { name: 'Seat Scrubbing & Foam Upholstery', description: 'Deep foam cleaning lifts dirt and stains from seats and upholstery for a sanitized finish' }
    ],
    highlights: []
  },
  interior_detailing: {
    included: [
      { name: 'Dashboard Polishing', description: 'Premium polish delivers deep, durable shine and essential surface protection' },
      { name: 'Seat Scrubbing & Foam Upholstery', description: 'Thorough cleaning, protecting and restoring of seats and upholstery' },
      { name: 'Floor Mat Cleaning', description: 'Removes dirt and grime for a spot-free, brilliant finish' },
      { name: 'AC Vent Cleaning', description: 'The front AC vents are cleaned' }
    ],
    highlights: []
  },
  car_wash: {
    included: [
      { name: 'Tyre Polishing', description: 'Tyre polish for a finishing touch' },
      { name: 'Interior Vacuuming', description: 'Complete interior vacuuming plus detailing for floors, carpets and hard-to-reach areas' },
      { name: 'Exterior Foam Wash', description: 'Deep foam cleaning lifts dirt and stains, ensuring a sanitized, fresh finish' }
    ],
    highlights: []
  },
  amc_ceramic: {
    included: [
      { name: 'Rubbing Polish', description: 'One rubbing polish worth ₹2,999 included' },
      { name: 'Flat 20% Off', description: 'Flat 20% off on final invoice for all services, unlimited times in the calendar year' },
      { name: 'CarQure Kit', description: 'Thoughtfully crafted CarQure kit worth ₹799' },
      { name: 'Instant Service', description: 'One instant service worth ₹1,999, at ₹999' }
    ],
    highlights: AMC_HIGHLIGHTS
  },
  amc_graphene: {
    included: [
      { name: 'Rubbing Polish', description: 'One rubbing polish worth ₹4,999 included' },
      { name: 'CarQure Kit', description: 'Thoughtfully crafted CarQure kit worth ₹1,499' },
      { name: 'Instant Service', description: 'One instant service worth ₹1,999 included' },
      { name: 'Complete Car Spa', description: 'One complete car spa worth ₹3,999, at ₹1,999' },
      { name: 'Flat 30% Off', description: 'Flat 30% off on final invoice for all services, unlimited times in the calendar year' }
    ],
    highlights: AMC_HIGHLIGHTS
  },
  // carqure.com's live API has no feature data at all for this service —
  // a sensible set is authored here in the same style as their other services.
  ceramic_coating: {
    included: [
      { name: 'Paint Surface Preparation', description: 'Decontamination and correction before coating for maximum adhesion' },
      { name: 'Ceramic Coat Application', description: 'Professional-grade ceramic coating applied across the full exterior' },
      { name: 'Curing & Inspection', description: 'Controlled curing followed by a final quality inspection' },
      { name: 'Maintenance Guidance', description: 'Aftercare tips to keep the coating performing at its best' }
    ],
    highlights: highlights([
      'Long-lasting shine & UV protection',
      'Certified applicators',
      'Free pickup and drop service',
      'Service warranty'
    ])
  }
}

export function getServiceFeatures(slug: string) {
  return serviceFeatures[slug] ?? { included: [], highlights: [] }
}
