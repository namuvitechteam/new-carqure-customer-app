import React from 'react'

interface CheckBadgeProps {
  index?: number
  className?: string
}

/**
 * A checkmark that draws itself in on a loop, like someone just ticked it —
 * staggered by `index` so a grid of these plays left-to-right, row by row.
 */
export default function CheckBadge({ index = 0, className = '' }: CheckBadgeProps) {
  return (
    <span
      className={`check-badge flex h-9 w-9 items-center justify-center rounded-full bg-brand-accent text-white ${className}`}
      style={{ animationDelay: `${index * 0.2}s` }}
    >
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path
          d="M3 8.6l3.1 3.1L13 4.6"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="check-badge-path"
        />
      </svg>
    </span>
  )
}
