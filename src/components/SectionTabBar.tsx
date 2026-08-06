import React, { useEffect, useRef, useState } from 'react'

const sections = [
  { id: 'hero', label: 'Home' },
  { id: 'services', label: 'Services' },
  { id: 'how', label: 'How it works' },
  { id: 'why', label: 'Why us' },
  { id: 'app', label: 'Get the app' },
  { id: 'reviews', label: 'Reviews' },
  { id: 'pricing', label: 'Pricing' },
  { id: 'faq', label: 'FAQ' }
]

/**
 * Mobile-only fixed tab bar. Highlights the section currently in view and
 * auto-scrolls the strip so the active tab stays visible; tapping a tab jumps
 * to that section.
 */
export default function SectionTabBar() {
  const [active, setActive] = useState('hero')
  const stripRef = useRef<HTMLDivElement | null>(null)
  const tabRefs = useRef<Record<string, HTMLAnchorElement | null>>({})

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible) setActive(visible.target.id)
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: [0, 0.15, 0.4] }
    )

    sections.forEach((s) => {
      const el = document.getElementById(s.id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const tab = tabRefs.current[active]
    const strip = stripRef.current
    if (!tab || !strip) return
    const target = tab.offsetLeft - strip.clientWidth / 2 + tab.clientWidth / 2
    strip.scrollTo({ left: Math.max(0, target), behavior: 'smooth' })
  }, [active])

  return (
    <nav
      aria-label="Page sections"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-brand-surface-2 bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl md:hidden"
    >
      <div ref={stripRef} className="no-scrollbar flex gap-1 overflow-x-auto px-3 py-2">
        {sections.map((section) => (
          <a
            key={section.id}
            ref={(el) => {
              tabRefs.current[section.id] = el
            }}
            href={`/#${section.id}`}
            onClick={(e) => {
              const el = document.getElementById(section.id)
              if (el) {
                e.preventDefault()
                el.scrollIntoView({ behavior: 'smooth', block: 'start' })
              }
            }}
            className={`shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-xs font-bold transition-all duration-300 ${
              active === section.id
                ? 'bg-brand-primary text-white shadow-cta'
                : 'text-brand-ink-soft hover:bg-brand-surface'
            }`}
          >
            {section.label}
          </a>
        ))}
      </div>
    </nav>
  )
}
