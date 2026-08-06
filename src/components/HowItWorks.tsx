import React, { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Reveal from './Reveal'
import TextReveal from './TextReveal'
import LazyLottie from './LazyLottie'
import toolboxAnimation from '../assets/lottie/a-mechanic-stands-with-a-toolbox.json'
import standingWorkerAnimation from '../assets/lottie/the-worker-is-standing-next-to-the-car.json'
import repairingVehicleAnimation from '../assets/lottie/workers-are-repairing-the-vehicle.json'
import lookingAtCarAnimation from '../assets/lottie/the-worker-is-looking-at-the-car.json'

gsap.registerPlugin(ScrollTrigger)

// Real step copy from carqure.com
const steps = [
  {
    title: 'Book Online',
    text: 'Choose your service and schedule a convenient pickup time through our easy online booking.',
    loader: () => Promise.resolve({ default: toolboxAnimation })
  },
  {
    title: 'We Pick Up',
    text: 'Our team arrives at your location for free pickup — no need to visit a service center.',
    loader: () => Promise.resolve({ default: standingWorkerAnimation })
  },
  {
    title: 'Expert Service',
    text: 'Professional technicians provide quality care at our state-of-the-art facility.',
    loader: () => Promise.resolve({ default: repairingVehicleAnimation })
  },
  {
    title: 'Doorstep Delivery',
    text: 'Your freshly serviced car is delivered back to your doorstep at your convenience.',
    loader: () => Promise.resolve({ default: lookingAtCarAnimation })
  }
]

export default function HowItWorks() {
  const trackRef = useRef<HTMLDivElement | null>(null)
  const lineRef = useRef<HTMLDivElement | null>(null)
  const [activeStep, setActiveStep] = useState(0)

  useEffect(() => {
    const track = trackRef.current
    const line = lineRef.current
    if (!track || !line) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.set(line, { scaleY: 1 })
      setActiveStep(steps.length - 1)
      return
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        line,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: track,
            start: 'top 65%',
            end: 'bottom 55%',
            scrub: 0.4,
            onUpdate: (self) => {
              setActiveStep(Math.min(steps.length - 1, Math.floor(self.progress * steps.length)))
            }
          }
        }
      )
    })

    return () => ctx.revert()
  }, [])

  return (
    <section id="how" className="bg-brand-navy py-20 text-white">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center">
          <Reveal>
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-brand-accent">Seamless process</span>
          </Reveal>
          <TextReveal
            as="h2"
            text="Four steps. Zero stress."
            className="mt-4 block text-3xl font-black tracking-tight sm:text-4xl lg:text-5xl"
          />
          <Reveal className="mt-4">
            <p className="mx-auto max-w-xl text-white/60">
              From booking to delivery, you always know exactly where your car is and what’s happening to it.
            </p>
          </Reveal>
        </div>

        <div ref={trackRef} className="relative mt-16">
          {/* stepper rail */}
          <div className="absolute left-7 top-0 h-full w-0.5 bg-white/10 sm:left-1/2 sm:-translate-x-1/2" />
          <div
            ref={lineRef}
            className="absolute left-7 top-0 h-full w-0.5 origin-top bg-gradient-to-b from-brand-primary-light to-brand-accent sm:left-1/2 sm:-translate-x-1/2"
            style={{ transform: 'scaleY(0)' }}
          />

          <div className="space-y-12 sm:space-y-20">
            {steps.map((step, i) => {
              const isActive = i <= activeStep
              const isLeft = i % 2 === 0
              return (
                <div
                  key={step.title}
                  className={`relative grid items-center gap-6 pl-20 sm:grid-cols-2 sm:gap-16 sm:pl-0 ${
                    isLeft ? '' : ''
                  }`}
                >
                  {/* node on the rail */}
                  <div
                    className={`absolute left-7 top-8 z-10 flex h-11 w-11 -translate-x-1/2 items-center justify-center rounded-full border-2 text-sm font-black transition-all duration-500 sm:left-1/2 sm:top-1/2 sm:-translate-y-1/2 ${
                      isActive
                        ? 'scale-110 border-brand-accent bg-brand-primary text-white shadow-cta'
                        : 'border-white/20 bg-brand-navy text-white/40'
                    }`}
                  >
                    {i + 1}
                  </div>

                  <div className={`${isLeft ? 'sm:order-1 sm:pr-20 sm:text-right' : 'sm:order-2 sm:pl-20'}`}>
                    <h3
                      className={`text-2xl font-extrabold transition-colors duration-500 ${
                        isActive ? 'text-white' : 'text-white/40'
                      }`}
                    >
                      {step.title}
                    </h3>
                    <p
                      className={`mt-3 leading-7 transition-colors duration-500 ${
                        isActive ? 'text-white/70' : 'text-white/30'
                      }`}
                    >
                      {step.text}
                    </p>
                  </div>

                  <div className={`${isLeft ? 'sm:order-2 sm:pl-20' : 'sm:order-1 sm:pr-20'}`}>
                    <div
                      className={`mx-auto w-full max-w-xs overflow-hidden rounded-3xl bg-white/5 p-4 ring-1 transition-all duration-500 ${
                        isActive ? 'ring-brand-primary-light/40 shadow-cta' : 'ring-white/10 opacity-50'
                      }`}
                    >
                      <div className="rounded-2xl bg-white/90 p-2">
                        <LazyLottie loader={step.loader} className="h-40 w-full" />
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
