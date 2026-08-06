import type { LottieLoader } from '../components/LazyLottie'

export interface ServiceItem {
  id: string
  title: string
  slug: string
  category: string
  description: string
  hero: string
  details: string[]
  includedItems?: { name: string; description?: string }[]
  highlights?: string[]
  imageUrl?: string
  animationUrl?: string
  markupPercent?: number
  price: number
  strikePrice: number
  icon: LottieLoader
}

// serviceCategories intentionally removed — services are mapped from API only
