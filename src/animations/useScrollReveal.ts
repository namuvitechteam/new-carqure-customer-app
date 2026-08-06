import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

interface ScrollRevealOptions {
  y?: number
  duration?: number
  delay?: number
  /** Animate on mount instead of waiting for a scroll trigger (above-the-fold content). */
  immediate?: boolean
}

export function useScrollReveal<T extends HTMLElement>({ y = 24, duration = 0.7, delay = 0, immediate = false }: ScrollRevealOptions = {}) {
  const ref = useRef<T | null>(null)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.set(element, { opacity: 1, y: 0 })
      return
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        element,
        { opacity: 0, y },
        {
          opacity: 1,
          y: 0,
          duration,
          delay,
          ease: 'power3.out',
          ...(immediate
            ? {}
            : {
                scrollTrigger: {
                  trigger: element,
                  start: 'top 85%',
                  toggleActions: 'play none none reverse'
                }
              })
        }
      )
    })

    return () => ctx.revert()
  }, [y, duration, delay, immediate])

  return ref
}
