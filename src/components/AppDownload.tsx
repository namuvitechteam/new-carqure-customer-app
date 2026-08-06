import React from 'react'
import Reveal from './Reveal'
import TextReveal from './TextReveal'
import CountUpStat from './CountUpStat'
import { appStats } from '../data/stats'
import { appLinks } from '../data/links'
import mascotSrc from '../assets/mascot_best_friend.png'
import mascotAppSrc from '../assets/mascot-app-sm.png'
import appleLogoSrc from '../assets/apple-logo.png'
import playstoreLogoSrc from '../assets/playstore.png'

export function StoreButtons({ dark = false }: { dark?: boolean }) {
  const base =
    'inline-flex items-center gap-3 rounded-2xl px-5 py-3 transition duration-300 hover:-translate-y-1 hover:shadow-card-hover'
  const style = dark
    ? 'bg-white text-brand-ink'
    : 'bg-brand-navy text-white'
  return (
    <div className="flex flex-wrap gap-3">
      <a href={appLinks.ios} target="_blank" rel="noreferrer" className={`${base} ${style}`}>
        <img src={appleLogoSrc} alt="" aria-hidden="true" className="h-7 w-7 object-contain" draggable={false} />
        <span className="text-left">
          <span className={`block text-[10px] uppercase tracking-wide ${dark ? 'text-brand-ink-mute' : 'text-white/60'}`}>
            Download on the
          </span>
          <span className="block text-sm font-bold">App Store</span>
        </span>
      </a>
      <a href={appLinks.android} target="_blank" rel="noreferrer" className={`${base} ${style}`}>
        <img src={playstoreLogoSrc} alt="" aria-hidden="true" className="h-7 w-7 object-contain" draggable={false} />
        <span className="text-left">
          <span className={`block text-[10px] uppercase tracking-wide ${dark ? 'text-brand-ink-mute' : 'text-white/60'}`}>
            Get it on
          </span>
          <span className="block text-sm font-bold">Google Play</span>
        </span>
      </a>
    </div>
  )
}

/** Big mascot-led promo — placed as the third section on the home page. */
export function AppShowcase() {
  return (
    <section id="app" className="overflow-hidden bg-gradient-to-br from-brand-primary via-brand-primary-dark to-brand-navy py-20 text-white">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2">
        <Reveal className="relative order-2 lg:order-1">
          <div className="absolute inset-0 -z-0 flex items-center justify-center" aria-hidden="true">
            <div className="h-80 w-80 rounded-full bg-white/10 blur-2xl" />
          </div>
          <img
            src={mascotSrc}
            alt="CarQure mascot holding a thumbs up"
            className="relative z-10 mx-auto w-64 animate-float drop-shadow-2xl sm:w-80"
            draggable={false}
          />
        </Reveal>

        <div className="order-1 lg:order-2">
          <Reveal>
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-brand-accent">Autocare anytime, anywhere</span>
          </Reveal>
          <TextReveal
            as="h2"
            text="Your car’s best friend lives in your pocket."
            className="mt-4 block max-w-lg text-3xl font-black tracking-tight sm:text-4xl lg:text-5xl"
          />
          <Reveal className="mt-5">
            <p className="max-w-lg leading-8 text-white/70">
              Book services, get transparent itemized quotes before you commit, track every step of the
              job live, and keep your car’s complete digital health record — all in the CarQure app.
            </p>
          </Reveal>

          <Reveal className="mt-8 flex gap-8">
            {appStats.map((stat) => (
              <CountUpStat
                key={stat.id}
                stat={stat}
                valueClassName="text-3xl font-extrabold text-white"
                labelClassName="mt-1 text-xs font-medium uppercase tracking-wide text-white/50"
              />
            ))}
          </Reveal>

          <Reveal className="mt-8">
            <StoreButtons dark />
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/**
 * Compact repeat CTA. Defaults to the dark navy panel used at the very
 * bottom of the home page, above the footer. `theme="light"` gives a
 * glassmorphism panel for use inline within an already-light page (e.g.
 * between two light sections on a service detail page).
 */
export function AppBottomBanner({ theme = 'dark' }: { theme?: 'dark' | 'light' } = {}) {
  const isLight = theme === 'light'

  return (
    <section className={isLight ? 'bg-white py-16' : 'bg-brand-surface py-16'}>
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <div
            className={`relative overflow-hidden rounded-[2.5rem] px-8 py-12 sm:px-14 ${
              isLight
                ? 'border border-white bg-white/60 text-brand-ink shadow-card ring-1 ring-brand-primary/10 backdrop-blur-xl'
                : 'bg-brand-navy text-white'
            }`}
          >
            <div
              className={`pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full blur-3xl ${
                isLight ? 'bg-brand-primary/15' : 'bg-brand-primary/30'
              }`}
              aria-hidden="true"
            />
            {isLight && (
              <div className="pointer-events-none absolute -left-10 bottom-0 h-48 w-48 rounded-full bg-brand-accent/15 blur-3xl" aria-hidden="true" />
            )}
            <div className="relative grid items-center gap-8 sm:grid-cols-[1fr_auto_auto]">
              <div>
                <h2 className={`text-2xl font-black tracking-tight sm:text-3xl ${isLight ? 'text-brand-ink' : ''}`}>
                  Ready for stress-free car care?
                </h2>
                <p className={`mt-2 max-w-md ${isLight ? 'text-brand-ink-soft' : 'text-white/60'}`}>
                  Download CarQure and book your first doorstep service in under a minute.
                </p>
              </div>
              <StoreButtons dark={!isLight} />
              <img
                src={mascotAppSrc}
                alt=""
                aria-hidden="true"
                className="hidden w-32 drop-shadow-xl sm:block"
                draggable={false}
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default AppShowcase
