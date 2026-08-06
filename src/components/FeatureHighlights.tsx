import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import FeatureIcon from './icons/FeatureIcon'
import type { HighlightItem } from '../data/serviceFeatures'

gsap.registerPlugin(ScrollTrigger)

/**
 * Icon "reveal" — each icon simply fades/scales/pops into place on scroll,
 * staggered. No shape-morphing, just an entrance animation.
 */
export default function FeatureHighlights({ items }: { items: HighlightItem[] }) {
  const containerRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return
    const cards = container.querySelectorAll('.feature-card')

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.set(cards, { opacity: 1, scale: 1, y: 0 })
      return
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        cards,
        { opacity: 0, y: 16, scale: 0.82 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.5,
          ease: 'back.out(1.7)',
          stagger: 0.08,
          scrollTrigger: { trigger: container, start: 'top 85%', toggleActions: 'play none none none', once: true }
        }
      )
    })

    return () => ctx.revert()
  }, [items])

  if (!items.length) return null

  return (
    <div ref={containerRef} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((item) => (
        <div
          key={item.text}
          className="feature-card flex items-start gap-3 rounded-2xl bg-brand-surface p-5 ring-1 ring-brand-surface-2 transition-colors duration-300 hover:bg-brand-tint"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-primary/10 text-brand-primary">
            <FeatureIcon type={item.icon} />
          </span>
          <p className="pt-1.5 text-sm font-semibold leading-6 text-brand-ink">{item.text}</p>
        </div>
      ))}
    </div>
  )
}
