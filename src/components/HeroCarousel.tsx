import React, { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { heroCarouselImages } from '../data/images'

const INTERVAL_MS = 4600

interface HeroCarouselProps {
  heightClass?: string
}

/**
 * Auto-rotating hero carousel. Not user-navigable by design — each new slide
 * "squeegees" in over the previous one: a soft highlight bar sweeps across
 * while the incoming image is revealed behind it via clip-path.
 */
export default function HeroCarousel({ heightClass = 'h-[420px] lg:h-[520px]' }: HeroCarouselProps) {
  const [index, setIndex] = useState(0)
  const incomingRef = useRef<HTMLDivElement | null>(null)
  const wiperRef = useRef<HTMLDivElement | null>(null)
  const reduced = useRef(false)

  useEffect(() => {
    reduced.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const id = setInterval(() => setIndex((i) => (i + 1) % heroCarouselImages.length), INTERVAL_MS)
    return () => clearInterval(id)
  }, [])

  useEffect(() => {
    const incoming = incomingRef.current
    const wiper = wiperRef.current
    if (!incoming || !wiper || reduced.current) return

    const tl = gsap.timeline()
    tl.fromTo(
      incoming,
      { clipPath: 'inset(0% 100% 0% 0%)' },
      { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.05, ease: 'power3.inOut' }
    ).fromTo(
      wiper,
      { left: '-12%', opacity: 1 },
      { left: '104%', opacity: 1, duration: 1.05, ease: 'power3.inOut' },
      '<'
    ).to(wiper, { opacity: 0, duration: 0.2 })

    return () => {
      tl.kill()
    }
  }, [index])

  const current = heroCarouselImages[index]
  const previous = heroCarouselImages[(index - 1 + heroCarouselImages.length) % heroCarouselImages.length]

  return (
    <div className={`relative w-full select-none overflow-hidden rounded-[2rem] shadow-card ${heightClass}`} aria-hidden="true">
      {/* previous slide sits underneath */}
      <img src={previous.src} alt="" className="absolute inset-0 h-full w-full object-cover" draggable={false} />

      {/* incoming slide wipes in on top */}
      <div ref={incomingRef} className="absolute inset-0" style={{ clipPath: 'inset(0% 0% 0% 0%)' }}>
        <img src={current.src} alt={current.alt} className="h-full w-full object-cover" draggable={false} />
      </div>

      {/* squeegee highlight bar */}
      <div
        ref={wiperRef}
        className="pointer-events-none absolute top-0 h-full w-[8%] opacity-0"
        style={{
          background:
            'linear-gradient(90deg, transparent, rgba(255,255,255,0.45) 45%, rgba(255,255,255,0.75) 50%, rgba(255,255,255,0.45) 55%, transparent)'
        }}
      />

      {/* subtle brand tint + bottom gradient for depth */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-navy/50 via-transparent to-transparent" />

      {/* progress dots (indicator only, not clickable) */}
      <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 gap-2">
        {heroCarouselImages.map((img, i) => (
          <span
            key={img.src}
            className={`h-1.5 rounded-full transition-all duration-500 ${
              i === index ? 'w-7 bg-white' : 'w-1.5 bg-white/50'
            }`}
          />
        ))}
      </div>
    </div>
  )
}
