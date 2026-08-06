import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function useCountUp(target: number, { duration = 1.6, decimals = 0 }: { duration?: number; decimals?: number } = {}) {
  const ref = useRef<HTMLElement | null>(null)
  const [value, setValue] = useState(0)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setValue(target)
      return
    }

    const counter = { current: 0 }
    const ctx = gsap.context(() => {
      gsap.to(counter, {
        current: target,
        duration,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: element,
          start: 'top 85%',
          toggleActions: 'play none none none',
          once: true
        },
        onUpdate: () => setValue(Number(counter.current.toFixed(decimals)))
      })
    })

    return () => ctx.revert()
  }, [target, duration, decimals])

  return { ref, value }
}
