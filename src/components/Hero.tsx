import React from 'react'
import Reveal from './Reveal'
import TextReveal from './TextReveal'
import CountUpStat from './CountUpStat'
import HeroCarousel from './HeroCarousel'
import { trustStats } from '../data/stats'
import { useBooking } from '../booking/BookingContext'
import heroCenterSrc from '../assets/hero-center-sm.png'

const heroUsps = [
  'Free doorstep pickup & delivery on every booking',
  'Transparent, itemized quotes before any work starts',
  '90-day warranty and satisfaction guarantee on all work'
]

export default function Hero() {
  const { openBooking } = useBooking()

  return (
    <section id="hero" className="relative overflow-hidden bg-gradient-to-b from-brand-tint via-white to-white pb-16 pt-12 lg:pt-20">
      <div className="pointer-events-none absolute -left-32 top-0 h-96 w-96 rounded-full bg-brand-primary/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-brand-accent/10 blur-3xl" />

      <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 lg:grid-cols-[5fr_3fr_4fr] lg:gap-6">
        {/* first column — text. Mobile only: a very low-opacity mascot
            watermark sits behind it in the top-right corner (desktop shows
            the full mascot as its own column instead, further right). */}
        <div className="relative">
          <img
            src={heroCenterSrc}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute -right-6 -top-4 h-[300px] w-auto object-contain opacity-[0.07] sm:h-[360px] lg:hidden"
          />

          <div className="relative z-10">
            <Reveal immediate>
              <span className="inline-flex items-center gap-2 rounded-full bg-brand-tint px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-brand-primary ring-1 ring-brand-primary/15">
                <span className="h-2 w-2 animate-pulse rounded-full bg-brand-accent" />
                India’s trusted doorstep car care
              </span>
            </Reveal>

            <TextReveal
              immediate
              as="h1"
              text="Premium car care at your doorstep."
              className="mt-6 block max-w-xl text-4xl font-black leading-[1.08] tracking-tight text-brand-ink sm:text-5xl lg:text-6xl"
            />

            <Reveal immediate delay={0.25}>
              <p className="mt-5 max-w-lg text-lg leading-8 text-brand-ink-soft">
                We treat your car like it’s our own — and we promise you a completely
                stress-free experience from the moment you book until it’s back at your door.
              </p>
            </Reveal>

            <Reveal immediate delay={0.4}>
              <ul className="mt-6 space-y-3">
                {heroUsps.map((usp) => (
                  <li key={usp} className="flex items-start gap-3 text-brand-ink">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-accent text-sm font-bold text-white">
                      ✓
                    </span>
                    <span className="font-medium">{usp}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal immediate delay={0.55}>
              <button
                type="button"
                onClick={() => openBooking()}
                className="mt-8 rounded-full bg-brand-primary px-10 py-4 text-base font-bold text-white shadow-cta transition duration-300 hover:-translate-y-1 hover:bg-brand-primary-dark"
              >
                Book Now
              </button>
            </Reveal>

            <Reveal immediate delay={0.7} className="mt-8 grid max-w-md grid-cols-3 gap-6 border-t border-brand-surface-2 pt-6">
              {trustStats.map((stat) => (
                <CountUpStat
                  key={stat.id}
                  stat={stat}
                  valueClassName="text-2xl font-extrabold text-brand-ink"
                  labelClassName="mt-1 text-xs font-medium uppercase tracking-wide text-brand-ink-mute"
                />
              ))}
            </Reveal>
          </div>
        </div>

        {/* center column — mascot, desktop only */}
        <Reveal immediate delay={0.3} className="hidden justify-self-center lg:block">
          <img
            src={heroCenterSrc}
            alt="CarQure mascot mechanic giving a thumbs up"
            className="h-[380px] w-auto object-contain lg:h-[480px]"
            draggable={false}
          />
        </Reveal>

        {/* right column — carousel */}
        <Reveal immediate delay={0.45}>
          <HeroCarousel heightClass="h-[360px] lg:h-[420px]" />
        </Reveal>
      </div>
    </section>
  )
}
