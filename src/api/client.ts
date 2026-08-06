import type { ServiceItem } from '../data/serviceTypes'
import faqMock from '../mocks/faq.json'
import defaultServiceAnimation from '../assets/lottie/branded/the-worker-is-looking-at-the-car.json'

const USE_MOCK = false
const LOCAL_API_URL = 'http://localhost:3000'
const BASE_URL = import.meta.env.VITE_NAMUVI_BASE_URL || LOCAL_API_URL

export interface FaqItem {
  q: string
  a: string
}

export interface BookingPayload {
  name: string
  phone: string
  carBrand: string
  vehicleNumber?: string
  service?: string
}

function mockDelay<T>(value: T): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), 150))
}

export function buildApiUrl(path: string): string {
  const normalizedBase = BASE_URL.replace(/\/$/, '')
  const normalizedPath = path.startsWith('/') ? path : `/${path}`
  return normalizedBase ? `${normalizedBase}${normalizedPath}` : normalizedPath
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '')
}

function normalizePrice(value: unknown, fallback: number): number {
  if (typeof value === 'number') return value
  if (typeof value === 'string') {
    const numeric = Number(value.replace(/[^0-9.-]/g, ''))
    return Number.isFinite(numeric) ? numeric : fallback
  }
  return fallback
}

function normalizeText(value: unknown): string {
  return typeof value === 'string' ? value.trim() : ''
}

function isLikelyMediaUrl(value: string): boolean {
  const url = normalizeText(value).toLowerCase()
  if (!url) return false

  const extensions = ['.png', '.jpg', '.jpeg', '.webp', '.gif', '.svg', '.json']
  const hasExtension = extensions.some((ext) => url.endsWith(ext))
  const looksLikeUrl = /^(https?:)?\/\//.test(url) || url.startsWith('/')

  return hasExtension || looksLikeUrl
}

function resolveMediaUrl(value: unknown): string {
  if (typeof value === 'string') {
    return isLikelyMediaUrl(value) ? normalizeText(value) : ''
  }
  if (Array.isArray(value)) {
    for (const item of value) {
      const resolved = resolveMediaUrl(item)
      if (resolved) return resolved
    }
    return ''
  }
  if (value && typeof value === 'object') {
    const item = value as Record<string, unknown>
    const candidate = normalizeText(
      item.url ?? item.src ?? item.path ?? item.image_url ?? item.imageUrl ?? item.web_thumbnail_url ?? item.thumbnailUrl ?? item.media_url ?? item.mediaUrl ?? item.uri ?? item.thumbnail
    )
    return isLikelyMediaUrl(candidate) ? candidate : ''
  }
  return ''
}

function unwrapPayload(item: unknown): Record<string, unknown> {
  if (!item || typeof item !== 'object' || Array.isArray(item)) return {}

  const input = item as Record<string, unknown>
  const nested = input.data ?? input.item ?? input.result ?? input.service ?? input.payload ?? input.body

  if (nested && typeof nested === 'object' && !Array.isArray(nested)) {
    return nested as Record<string, unknown>
  }

  return input
}

function normalizeDetails(input: Record<string, unknown>, fallback: string[]): string[] {
  if (Array.isArray(input.details)) {
    const details = input.details.filter((entry): entry is string => typeof entry === 'string')
    if (details.length > 0) return details
  }

  if (Array.isArray(input.included) || Array.isArray(input.ts_included)) {
    const source: unknown[] = Array.isArray(input.included)
      ? input.included
      : Array.isArray(input.ts_included)
        ? input.ts_included
        : []
    const details = source
      .map((entry) => {
        if (typeof entry === 'string') return entry
        if (entry && typeof entry === 'object') {
          const item = entry as Record<string, unknown>
          return normalizeText(
            item.name ?? item.title ?? item.label ?? item.description ?? item.item_name ?? item.text
          )
        }
        return ''
      })
      .filter(Boolean)
    if (details.length > 0) return details
  }

  if (Array.isArray(input.packages)) {
    const details = input.packages
      .flatMap((entry) => {
        if (!entry || typeof entry !== 'object') return []
        const packageItem = entry as Record<string, unknown>
        const included = Array.isArray(packageItem.whats_included) ? packageItem.whats_included : []
        return included
          .map((item) => {
            if (typeof item === 'string') return item
            if (item && typeof item === 'object') {
              const obj = item as Record<string, unknown>
              return normalizeText(
                obj.name ?? obj.title ?? obj.label ?? obj.description ?? obj.item_name ?? obj.text
              )
            }
            return ''
          })
          .filter(Boolean)
      })

    if (details.length > 0) return details
  }

  return fallback
}

function normalizeIncludedItems(input: Record<string, unknown>): { name: string; description?: string }[] {
  let source: unknown[] = Array.isArray(input.whats_included)
    ? input.whats_included
    : Array.isArray(input.included)
    ? input.included
    : Array.isArray(input.ts_included)
    ? input.ts_included
    : []

  if (source.length === 0 && Array.isArray(input.packages)) {
    source = input.packages.flatMap((packageEntry) => {
      if (!packageEntry || typeof packageEntry !== 'object') return []
      const pkg = packageEntry as Record<string, unknown>
      return Array.isArray(pkg.whats_included) ? pkg.whats_included : []
    })
  }

  const seen = new Set<string>()
  return source
    .map((entry) => {
      if (typeof entry === 'string') return { name: normalizeText(entry) }
      if (entry && typeof entry === 'object') {
        const item = entry as Record<string, unknown>
        const name = normalizeText(
          item.name ?? item.title ?? item.label ?? item.item_name ?? item.text
        )
        const description = normalizeText(
          item.description ?? item.summary ?? item.details ?? item.text
        )
        return name ? { name, description: description || undefined } : null
      }
      return null
    })
    .filter((entry): entry is { name: string; description?: string } => Boolean(entry))
    .filter((entry) => {
      if (seen.has(entry.name)) return false
      seen.add(entry.name)
      return true
    })
}

function normalizeHighlights(input: Record<string, unknown>): string[] {
  let source: unknown[] = Array.isArray(input.highlights)
    ? input.highlights
    : Array.isArray(input.ts_highlights)
    ? input.ts_highlights
    : []

  if (source.length === 0 && Array.isArray(input.packages)) {
    source = input.packages.flatMap((packageEntry) => {
      if (!packageEntry || typeof packageEntry !== 'object') return []
      const pkg = packageEntry as Record<string, unknown>
      return Array.isArray(pkg.highlights) ? pkg.highlights : []
    })
  }

  const seen = new Set<string>()
  return source
    .map((entry) => {
      if (typeof entry === 'string') return normalizeText(entry)
      if (entry && typeof entry === 'object') {
        const item = entry as Record<string, unknown>
        return normalizeText(
          item.text ?? item.name ?? item.title ?? item.label ?? item.description ?? item.item_name
        )
      }
      return ''
    })
    .filter(Boolean)
    .filter((text) => {
      if (seen.has(text)) return false
      seen.add(text)
      return true
    })
}

function normalizeCategoryValue(value: unknown): string {
  if (Array.isArray(value)) {
    for (const item of value) {
      const mapped = normalizeCategoryValue(item)
      if (mapped) return mapped
    }
    return ''
  }

  if (value && typeof value === 'object') {
    const item = value as Record<string, unknown>
    return normalizeCategoryValue(
      item.category ??
      item.categories ??
      item.name ??
      item.title ??
      item.type ??
      item.typeName ??
      item.categoryName ??
      item.serviceCategory
    )
  }

  const candidate = normalizeText(value)
  if (!candidate) return ''

  const normalized = candidate.toLowerCase().replace(/\s+/g, ' ').trim()

  if (/(^|\W)(amc|plan|membership)(\W|$)/i.test(normalized)) {
    return 'AMC Plans'
  }

  if (/(^|\W)(body|paint|bumper|restoration|dent|scratch)(\W|$)/i.test(normalized)) {
    return 'Body & Paint'
  }

  if (/(^|\W)(detailing|detailng|spa|wash|polish|interior|car wash|ceramic)(\W|$)/i.test(normalized)) {
    return 'Detailing & Spa'
  }

  if (/(^|\W)(ac|aircon|air con|air conditioner|engine|battery|brake|coolant|maintenance|repair|service|check|inspection|oil|filter)(\W|$)/i.test(normalized)) {
    return 'Service & Repair'
  }

  const cleaned = normalized.replace(/\band\b/gi, '&').replace(/\s*&\s*/g, ' & ').replace(/\s+/g, ' ').trim()
  switch (cleaned.toLowerCase()) {
    case 'service & repair':
      return 'Service & Repair'
    case 'body & paint':
      return 'Body & Paint'
    case 'detailing & spa':
      return 'Detailing & Spa'
    case 'amc plans':
      return 'AMC Plans'
    default:
      return candidate
  }
}

function inferCategory(input: Record<string, unknown>, title: string): string {
  const candidateKeys = [
    'category',
    'categories',
    'category_name',
    'categoryName',
    'service_category',
    'serviceCategory',
    'service_type',
    'serviceType',
    'group',
    'group_name',
    'groupName',
    'type',
    'type_name',
    'typeName'
  ]

  for (const key of candidateKeys) {
    const mapped = normalizeCategoryValue((input as Record<string, unknown>)[key])
    if (mapped) return mapped
  }

  const normalizedTitle = title.toLowerCase()
  const sourceText = `${normalizedTitle} ${normalizeText(
    (input.url_name ?? input.slug ?? input.service_slug ?? input.url ?? input.name) as unknown
  ).toLowerCase()}`

  if (sourceText.includes('amc') || sourceText.includes('plan') || sourceText.includes('membership')) {
    return 'AMC Plans'
  }

  if (
    sourceText.includes('body') ||
    sourceText.includes('paint') ||
    sourceText.includes('bumper') ||
    sourceText.includes('restoration') ||
    sourceText.includes('dent') ||
    sourceText.includes('scratch')
  ) {
    return 'Body & Paint'
  }

  if (
    sourceText.includes('detailing') ||
    sourceText.includes('spa') ||
    sourceText.includes('wash') ||
    sourceText.includes('polish') ||
    sourceText.includes('interior') ||
    sourceText.includes('car wash') ||
    sourceText.includes('ceramic')
  ) {
    return 'Detailing & Spa'
  }

  if (
    sourceText.includes('ac') ||
    sourceText.includes('aircon') ||
    sourceText.includes('air con') ||
    sourceText.includes('air conditioner') ||
    sourceText.includes('engine') ||
    sourceText.includes('battery') ||
    sourceText.includes('brake') ||
    sourceText.includes('coolant') ||
    sourceText.includes('maintenance') ||
    sourceText.includes('repair') ||
    sourceText.includes('service') ||
    sourceText.includes('check') ||
    sourceText.includes('inspection') ||
    sourceText.includes('oil') ||
    sourceText.includes('filter')
  ) {
    return 'Service & Repair'
  }

  return ''
}

function normalizeService(item: unknown): ServiceItem {
  const input = unwrapPayload(item)
  const title = normalizeText(input.name ?? input.title ?? input.serviceName ?? input.service_name)
  const slugValue = normalizeText(input.url_name ?? input.slug ?? input.service_slug ?? input.url ?? slugify(title))
  const slug = slugValue || slugify(title) || 'service'
  const description = normalizeText(input.description ?? input.summary)
  const hero = normalizeText(input.hero ?? input.summary ?? input.description ?? description)
  const price = normalizePrice(input.base_price ?? input.price ?? input.current_price ?? input.amount, 0)
  const strikePrice = normalizePrice(input.actual_price ?? input.strike_price ?? input.original_price ?? input.market_price ?? input.base_price ?? input.price, price)
  const details = normalizeDetails(input, description ? [description] : [])
  const includedItems = normalizeIncludedItems(input)
  const highlights = normalizeHighlights(input)
  const category = inferCategory(input, title)
  const markupPercent = normalizePrice(input.markup_percent ?? input.markupPercent, 0)
  const rawMediaUrl =
    resolveMediaUrl(input.web_carousel_images ?? input.web_carouselImages) ||
    resolveMediaUrl(input.web_image_url ?? input.webImageUrl) ||
    resolveMediaUrl(input.image_url ?? input.imageUrl) ||
    resolveMediaUrl(input.web_thumbnail_url ?? input.web_thumbnailUrl) ||
    resolveMediaUrl(input.media_url ?? input.mediaUrl)
  const isJsonThumb = rawMediaUrl.toLowerCase().endsWith('.json')

  return {
    id: String(input.id ?? input.service_id ?? slug),
    title: title || 'Service',
    slug,
    category,
    description: description || 'Service details coming soon.',
    hero: hero || description || 'Service details coming soon.',
    details,
    includedItems: includedItems.length > 0 ? includedItems : undefined,
    highlights: highlights.length > 0 ? highlights : undefined,
    imageUrl: !isJsonThumb ? rawMediaUrl || undefined : undefined,
    animationUrl: isJsonThumb ? rawMediaUrl || undefined : undefined,
    markupPercent: markupPercent > 0 ? markupPercent : undefined,
    price,
    strikePrice,
    icon: () => Promise.resolve({ default: defaultServiceAnimation as unknown })
  }
}

function normalizeServices(payload: unknown): ServiceItem[] {
  if (Array.isArray(payload)) {
    return payload.map((item) => normalizeService(item))
  }

  if (payload && typeof payload === 'object') {
    const maybe = payload as { data?: unknown; items?: unknown; results?: unknown; services?: unknown; payload?: unknown }
    if (Array.isArray(maybe.data)) return maybe.data.map((item) => normalizeService(item))
    if (Array.isArray(maybe.items)) return maybe.items.map((item) => normalizeService(item))
    if (Array.isArray(maybe.results)) return maybe.results.map((item) => normalizeService(item))
    if (Array.isArray(maybe.services)) return maybe.services.map((item) => normalizeService(item))
    if (Array.isArray(maybe.payload)) return maybe.payload.map((item) => normalizeService(item))
    return [normalizeService(payload)]
  }

  return []
}

let servicesCache: ServiceItem[] | null = null
let servicesPromise: Promise<ServiceItem[]> | null = null

export async function fetchServices(): Promise<ServiceItem[]> {
  if (USE_MOCK) return mockDelay([])
  if (servicesCache) return servicesCache
  if (servicesPromise) return servicesPromise

  servicesPromise = fetch(buildApiUrl('/api/v1/services/web'))
    .then((resp) => {
      if (!resp.ok) throw new Error(`Failed to load services: ${resp.status}`)
      return resp.json()
    })
    .then((payload) => {
      const services = normalizeServices(payload)
      servicesCache = services
      servicesPromise = null
      return services
    })
    .catch((error) => {
      servicesPromise = null
      throw error
    })

  return servicesPromise
}

const serviceSlugCache = new Map<string, ServiceItem | null>()
const serviceSlugPromises = new Map<string, Promise<ServiceItem | null>>()

export async function fetchServiceBySlug(slug: string): Promise<ServiceItem | null> {
  if (!slug) return null
  if (USE_MOCK) return mockDelay(null)

  if (serviceSlugCache.has(slug)) {
    return serviceSlugCache.get(slug) ?? null
  }

  if (serviceSlugPromises.has(slug)) {
    return serviceSlugPromises.get(slug)!
  }

  const promise = fetch(buildApiUrl(`/api/v1/services/web/url/${encodeURIComponent(slug)}`))
    .then((resp) => {
      if (!resp.ok) return null
      return resp.json()
    })
    .then((payload) => {
      const service = payload ? normalizeService(payload) : null
      serviceSlugCache.set(slug, service)
      serviceSlugPromises.delete(slug)
      return service
    })
    .catch(() => {
      serviceSlugPromises.delete(slug)
      return null
    })

  serviceSlugPromises.set(slug, promise)
  return promise
}

export async function fetchFaq(): Promise<FaqItem[]> {
  return mockDelay(faqMock as FaqItem[])
}

export async function submitBooking(payload: BookingPayload): Promise<{ ok: boolean }> {
  if (USE_MOCK) return mockDelay({ ok: true })

  const resp = await fetch(buildApiUrl('/api/v1/bookings'), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  })
  return resp.json()
}

export default { fetchServices, listServices: fetchServices, fetchFaq, submitBooking }

export type { ServiceItem }
