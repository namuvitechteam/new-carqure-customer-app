import React, { useEffect, useRef, useState } from 'react'
import Lottie, { LottieRefCurrentProps } from 'lottie-react'

export type LottieLoader = () => Promise<{ default: unknown }>

interface LazyLottieProps {
  loader?: LottieLoader
  animationUrl?: string
  className?: string
}

export default function LazyLottie({ loader, animationUrl, className = '' }: LazyLottieProps) {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const lottieRef = useRef<LottieRefCurrentProps | null>(null)
  const [data, setData] = useState<unknown>(null)
  const loadedRef = useRef(false)

  useEffect(() => {
    const element = containerRef.current
    if (!element) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!loadedRef.current) {
            loadedRef.current = true
            if (loader) {
              loader().then((mod) => setData(mod.default))
            } else if (animationUrl) {
              fetch(animationUrl)
                .then((resp) => resp.json())
                .then((json) => setData(json))
                .catch(() => {
                  /* ignore remote fetch failures */
                })
            }
          }
          lottieRef.current?.play()
        } else {
          lottieRef.current?.pause()
        }
      },
      { threshold: 0.2 }
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [animationUrl, loader])

  return (
    <div
      ref={containerRef}
      className={className}
      style={{ filter: 'drop-shadow(0 10px 14px rgba(13, 22, 38, 0.28)) drop-shadow(0 2px 4px rgba(13, 22, 38, 0.18))' }}
    >
      {data ? (
        <Lottie lottieRef={lottieRef} animationData={data} loop autoplay className="h-full w-full" />
      ) : (
        <div className="h-full w-full animate-pulse rounded-2xl bg-white/10" />
      )}
    </div>
  )
}
