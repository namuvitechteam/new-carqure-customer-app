import React from 'react'

interface SearchInputProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
  className?: string
}

export default function SearchInput({ value, onChange, placeholder = 'Search services…', className = '' }: SearchInputProps) {
  return (
    <div className={`relative ${className}`}>
      <svg
        width="18"
        height="18"
        viewBox="0 0 20 20"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-brand-ink-mute"
      >
        <circle cx="9" cy="9" r="6.5" stroke="currentColor" strokeWidth="1.8" />
        <path d="M14 14l4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
      <input
        type="search"
        role="searchbox"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-full border border-brand-surface-2 bg-white py-3.5 pl-11 pr-11 text-sm text-brand-ink shadow-card outline-none transition placeholder:text-brand-ink-mute focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20 [&::-webkit-search-cancel-button]:hidden"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label="Clear search"
          className="absolute right-3 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full bg-brand-surface-2 text-brand-ink-soft transition hover:bg-brand-primary hover:text-white"
        >
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
            <path d="M1.5 1.5l7 7M8.5 1.5l-7 7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>
      )}
    </div>
  )
}

function normalizeSearchText(value: string): string {
  return value
    .toLowerCase()
    .replace(/[_\W]+/g, ' ')
    .trim()
    .replace(/\s+/g, ' ')
}

/** Case-insensitive match across a service's searchable text. */
export function matchesService(service: any, query: string): boolean {
  const q = normalizeSearchText(query)
  if (!q) return true

  // Collect possible name/title fields that APIs might use
  const nameCandidates = [
    service.title,
    service.name,
    service.service_name,
    service.serviceName,
    service.slug,
    service.hero,
    service.description
  ]

  const includedText = Array.isArray(service.includedItems)
    ? service.includedItems.flatMap((item: any) => [item?.name ?? '', item?.description ?? ''])
    : []

  const details = Array.isArray(service.details) ? service.details : []
  const highlights = Array.isArray(service.highlights) ? service.highlights : []

  const haystack = [
    ...nameCandidates,
    service.category ?? '',
    ...details,
    ...includedText,
    ...highlights
  ]

  return normalizeSearchText(haystack.join(' ')).includes(q)
}
