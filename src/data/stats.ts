export interface TrustStat {
  id: string
  label: string
  value: number
  decimals: number
  prefix: string
  suffix: string
}

// Stats CarQure displays on their own site.
export const trustStats: TrustStat[] = [
  { id: 'customers', label: 'Happy customers', value: 10, decimals: 0, prefix: '', suffix: 'K+' },
  { id: 'technicians', label: 'Expert technicians', value: 50, decimals: 0, prefix: '', suffix: '+' },
  { id: 'satisfaction', label: 'Satisfaction rate', value: 98, decimals: 0, prefix: '', suffix: '%' }
]

// Real numbers from the CarQure listing on Google Play (used for app sections).
export const appStats: TrustStat[] = [
  { id: 'rating', label: 'Play Store rating', value: 4.4, decimals: 1, prefix: '', suffix: '★' },
  { id: 'downloads', label: 'App downloads', value: 5, decimals: 0, prefix: '', suffix: 'K+' }
]
