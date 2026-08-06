import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

interface TextRevealProps {
  text: string
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span'
  className?: string
  delay?: number
  stagger?: number
  /** Animate on mount instead of on scroll (above-the-fold content). */
  immediate?: boolean
}

/** Splits text into words and slides each up from behind an overflow mask on scroll. */
export default function TextReveal({ text, as: Tag = 'span', className = '', delay = 0, stagger = 0.045, immediate = false }: TextRevealProps) {
  const ref = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const words = element.querySelectorAll('.reveal-word > span')
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.set(words, { y: 0 })
      return
    }

    const ctx = gsap.context(() => {
      gsap.to(words, {
        y: 0,
        duration: 0.85,
        delay,
        stagger,
        ease: 'power4.out',
        ...(immediate
          ? {}
          : {
              scrollTrigger: {
                trigger: element,
                start: 'top 88%',
                toggleActions: 'play none none none',
                once: true
              }
            })
      })
    })

    return () => ctx.revert()
  }, [text, delay, stagger, immediate])

  return (
    <Tag ref={ref as never} className={className} aria-label={text}>
      {text.split(' ').map((word, i) => (
        <React.Fragment key={`${word}-${i}`}>
          <span className="reveal-word" aria-hidden="true">
            <span>{word}</span>
          </span>{' '}
        </React.Fragment>
      ))}
    </Tag>
  )
}
