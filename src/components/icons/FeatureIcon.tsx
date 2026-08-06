import React from 'react'
import type { IconKey } from '../../data/serviceFeatures'

const paths: Record<IconKey, React.ReactNode> = {
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3.5 2" />
    </>
  ),
  calendar: (
    <>
      <rect x="3.5" y="5" width="17" height="16" rx="2.5" />
      <path d="M3.5 10h17M8 3v4M16 3v4" />
    </>
  ),
  truck: (
    <>
      <path d="M2.5 16V6.5A1 1 0 0 1 3.5 5.5H14V16" />
      <path d="M14 9h4.2a1 1 0 0 1 .8.4l2 2.6v4H14" />
      <circle cx="7" cy="18" r="2" />
      <circle cx="17" cy="18" r="2" />
    </>
  ),
  shield: <path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z" />,
  wrench: (
    <path d="M14.5 3.5a4.5 4.5 0 0 0-5.8 5.8L3 15l3 3 5.7-5.7a4.5 4.5 0 0 0 5.8-5.8l-2.6 2.6-2.1-.6-.6-2.1 2.6-2.6z" />
  ),
  palette: (
    <>
      <path d="M12 3.5c-5 0-8.5 3.6-8.5 8 0 4.1 3.2 7.5 7 7.5.9 0 1.5-.7 1.5-1.5 0-.4-.2-.8-.4-1.1-.2-.3-.4-.6-.4-1 0-.7.6-1.2 1.3-1.2h2c3 0 5.5-2.3 5.5-5.4 0-2.9-3.6-5.3-8-5.3z" />
      <circle cx="8" cy="10.5" r="1.1" fill="currentColor" stroke="none" />
      <circle cx="11.5" cy="7.5" r="1.1" fill="currentColor" stroke="none" />
      <circle cx="15.5" cy="9" r="1.1" fill="currentColor" stroke="none" />
    </>
  ),
  paintDrop: <path d="M12 2s6 7 6 11.5a6 6 0 1 1-12 0C6 9 12 2 12 2z" />,
  sticker: (
    <>
      <path d="M12 3l7.5 4.3v9.4L12 21l-7.5-4.3V7.3L12 3z" />
      <path d="M8 10l2.5 2.5L16 7" />
    </>
  ),
  percent: (
    <>
      <circle cx="7" cy="7" r="2.5" />
      <circle cx="17" cy="17" r="2.5" />
      <path d="M18 6L6 18" />
    </>
  ),
  gift: (
    <>
      <rect x="3.5" y="9" width="17" height="11" rx="1.5" />
      <path d="M3.5 13h17M12 9v11M12 9C10 6 6.5 5 6.5 7.5S9 9 12 9zM12 9c2-3 5.5-4 5.5-1.5S15 9 12 9z" />
    </>
  ),
  sparkle: (
    <>
      <path d="M12 3l1.6 5.4L19 10l-5.4 1.6L12 17l-1.6-5.4L5 10l5.4-1.6L12 3z" />
    </>
  ),
  checkBadge: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M8.5 12.5l2.3 2.3L15.5 9.5" />
    </>
  )
}

export default function FeatureIcon({ type, className = 'h-5 w-5' }: { type: IconKey; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      {paths[type]}
    </svg>
  )
}
