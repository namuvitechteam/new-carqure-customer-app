import React, { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Reveal from './Reveal'
import TextReveal from './TextReveal'
import { chennaiGarages, toMapPercent } from '../data/chennaiLocations'

gsap.registerPlugin(ScrollTrigger)

const PIN_COLOR = '#5A2AE7'
// Source map is portrait (1344x1808). The wrapper below crops it to a
// landscape frame — this height (relative to the outer frame) is the
// minimum needed to fully cover a 3:2 landscape box, plus a bit extra
// for the "zoomed in" look.
const INNER_HEIGHT_PCT = 235

export default function PartnerGaragesMap() {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const mapSlotRef = useRef<HTMLDivElement | null>(null)
  const [active, setActive] = useState<string | null>(null)
  const loadedRef = useRef(false)

  // Lazy-load the 226KB map SVG only once this section actually scrolls
  // into view, the same pattern used for the Lottie animations — keeps it
  // out of the main bundle entirely.
  useEffect(() => {
    const container = containerRef.current
    const slot = mapSlotRef.current
    if (!container || !slot) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || loadedRef.current) return
        loadedRef.current = true
        import('../assets/chennai-map-branded.svg?raw').then((mod) => {
          slot.innerHTML = mod.default
        })
      },
      { threshold: 0.1 }
    )
    observer.observe(container)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const container = containerRef.current
    if (!container) return
    const pins = container.querySelectorAll('.garage-pin')

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.set(pins, { opacity: 1, scale: 1 })
      return
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        pins,
        { opacity: 0, scale: 0, y: -8 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.45,
          ease: 'back.out(2)',
          stagger: 0.02,
          scrollTrigger: { trigger: container, start: 'top 80%', toggleActions: 'play none none none', once: true }
        }
      )
    })

    return () => ctx.revert()
  }, [])

  return (
    <section className="bg-brand-surface py-20">
      <div className="mx-auto max-w-6xl px-6 text-center">
        <Reveal>
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-brand-primary">Our network</span>
        </Reveal>
        <TextReveal
          as="h2"
          text="Our proud partner garages across Chennai, creating satisfaction for car owners."
          className="mt-4 block text-3xl font-black tracking-tight text-brand-ink sm:text-4xl lg:text-5xl"
        />
        <Reveal className="mt-4">
          <p className="mx-auto max-w-xl text-brand-ink-soft">
            {chennaiGarages.length}+ certified partner locations, so a doorstep pickup is never far away.
          </p>
        </Reveal>
      </div>

      <Reveal className="mx-auto mt-12 max-w-3xl px-6">
        <div
          ref={containerRef}
          className="relative mx-auto aspect-[3/2] w-full overflow-hidden rounded-[2rem] bg-white p-4 shadow-card ring-1 ring-brand-surface-2"
        >
          {/* Landscape crop window: the natural portrait map is scaled up and
              centered inside this frame, so it visually reads as zoomed-in
              and wide rather than tall. */}
          <div
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
            style={{ height: `${INNER_HEIGHT_PCT}%`, aspectRatio: '1344 / 1808' }}
          >
            {/* Source map (recolored): Wikimedia Commons, "Chennai area
                locator map.svg" — CC BY-SA 3.0. */}
            <div
              ref={mapSlotRef}
              className="absolute inset-0 animate-pulse bg-brand-tint [&_#Legend]:hidden [&_svg]:h-full [&_svg]:w-full"
            />
            {chennaiGarages.map((garage) => {
              const { x, y } = toMapPercent(garage)
              const isActive = active === garage.name
              return (
                <button
                  key={garage.name}
                  type="button"
                  className="garage-pin group absolute -translate-x-1/2 -translate-y-full"
                  style={{ left: `${x}%`, top: `${y}%` }}
                  onMouseEnter={() => setActive(garage.name)}
                  onMouseLeave={() => setActive(null)}
                  onFocus={() => setActive(garage.name)}
                  onBlur={() => setActive(null)}
                  aria-label={`${garage.name} partner garage`}
                >
                  <span
                    className="absolute -inset-1.5 rounded-full opacity-40 animate-ping"
                    style={{ backgroundColor: PIN_COLOR, animationDuration: '2.4s' }}
                  />
                  <svg width="16" height="20" viewBox="0 0 16 20" fill="none" className="relative drop-shadow transition-transform duration-200 group-hover:scale-125">
                    <path
                      d="M8 0C3.6 0 0 3.6 0 8c0 5.6 8 12 8 12s8-6.4 8-12c0-4.4-3.6-8-8-8z"
                      fill={PIN_COLOR}
                    />
                    <circle cx="8" cy="8" r="3" fill="white" />
                  </svg>
                  {isActive && (
                    <span className="absolute bottom-full left-1/2 mb-1.5 -translate-x-1/2 whitespace-nowrap rounded-full bg-brand-navy px-3 py-1.5 text-xs font-bold text-white shadow-card">
                      {garage.name}
                    </span>
                  )}
                </button>
              )
            })}
          </div>
        </div>
      </Reveal>
    </section>
  )
}
