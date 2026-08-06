import React, { useEffect, useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import BookingForm from './BookingForm'

interface BookNowModalProps {
  open: boolean
  service?: string
  origin: { x: number; y: number } | null
  onClose: () => void
}

export default function BookNowModal({ open, service, origin, onClose }: BookNowModalProps) {
  // stays mounted while the exit animation plays
  const [visible, setVisible] = useState(false)
  const backdropRef = useRef<HTMLDivElement | null>(null)
  const panelRef = useRef<HTMLDivElement | null>(null)
  const closing = useRef(false)

  useEffect(() => {
    if (open) {
      setVisible(true)
      closing.current = false
    }
  }, [open])

  // iOS app-launch reveal: the panel springs up from the tapped point.
  useLayoutEffect(() => {
    if (!visible || !open) return
    const panel = panelRef.current
    const backdrop = backdropRef.current
    if (!panel || !backdrop) return

    document.body.style.overflow = 'hidden'
    document.documentElement.style.overflow = 'hidden'

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.set([panel, backdrop], { opacity: 1, scale: 1 })
      return
    }

    if (origin) {
      const rect = panel.getBoundingClientRect()
      const x = Math.min(Math.max(origin.x - rect.left, 0), rect.width)
      const y = Math.min(Math.max(origin.y - rect.top, 0), rect.height)
      panel.style.transformOrigin = `${x}px ${y}px`
    } else {
      panel.style.transformOrigin = '50% 100%'
    }

    gsap.fromTo(backdrop, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: 'power2.out' })
    gsap.fromTo(
      panel,
      { scale: 0.2, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.5, ease: 'back.out(1.2)' }
    )
  }, [visible, open, origin])

  // Reverse the launch animation, then unmount.
  const animateClose = React.useCallback(() => {
    if (closing.current) return
    closing.current = true
    const panel = panelRef.current
    const backdrop = backdropRef.current
    document.body.style.overflow = ''
    document.documentElement.style.overflow = ''

    if (!panel || !backdrop || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(false)
      onClose()
      return
    }

    gsap.to(backdrop, { opacity: 0, duration: 0.25, ease: 'power2.in' })
    gsap.to(panel, {
      scale: 0.2,
      opacity: 0,
      duration: 0.3,
      ease: 'power3.in',
      onComplete: () => {
        setVisible(false)
        onClose()
      }
    })
  }, [onClose])

  useEffect(() => {
    if (!visible) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && animateClose()
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      document.documentElement.style.overflow = ''
    }
  }, [visible, animateClose])

  if (!visible) return null

  return (
    <div
      ref={backdropRef}
      className="fixed inset-0 z-[80] flex items-end justify-center overflow-hidden bg-brand-navy/60 backdrop-blur-sm sm:items-center"
      onMouseDown={(e) => {
        if (panelRef.current && !panelRef.current.contains(e.target as Node)) animateClose()
      }}
      role="dialog"
      aria-modal="true"
      aria-label="Book a service"
    >
      <div
        ref={panelRef}
        className="max-h-[92vh] w-full max-w-md overflow-y-auto overflow-x-hidden rounded-t-3xl bg-white p-8 shadow-2xl scrollbar-hide sm:rounded-3xl"
      >
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brand-primary">Book a service</p>
            <h3 className="mt-2 text-2xl font-extrabold text-brand-ink">
              {service ? `Book ${service}` : 'Let’s get your car sorted'}
            </h3>
          </div>
          <button
            type="button"
            onClick={animateClose}
            aria-label="Close"
            className="rounded-full p-2 text-brand-ink-mute transition hover:bg-brand-surface hover:text-brand-ink"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <div className="mt-6">
          <BookingForm service={service} />
        </div>
      </div>
    </div>
  )
}
