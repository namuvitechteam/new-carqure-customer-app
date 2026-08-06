import React from 'react'
import { useScrollReveal } from '../animations/useScrollReveal'

interface RevealProps {
  className?: string
  y?: number
  delay?: number
  immediate?: boolean
  children: React.ReactNode
}

export default function Reveal({ className = '', y, delay, immediate, children }: RevealProps) {
  const ref = useScrollReveal<HTMLDivElement>({ y, delay, immediate })

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}
