import React, { useState } from 'react'
import Reveal from './Reveal'
import TextReveal from './TextReveal'
import LazyLottie from './LazyLottie'

// From carqure.com's own "Why Choose CarQure?" section + app positioning.
const reasons = [
  {
    id: 'certified',
    title: 'Certified experts',
    text: 'ASE-certified technicians with an average of 12+ years of experience — 50+ experts serving over 10,000 happy customers since 2018.',
    loader: () => import('../assets/lottie/branded/workers-are-repairing-the-vehicle.json')
  },
  {
    id: 'quality',
    title: 'Quality guaranteed',
    text: 'All work backed by our comprehensive 90-day warranty and satisfaction guarantee, using only genuine or OEM-quality parts.',
    loader: () => import('../assets/lottie/branded/a-mechanic-stands-with-a-toolbox.json')
  },
  {
    id: 'convenience',
    title: 'Unmatched convenience',
    text: 'Doorstep service that saves you time — we pick up, service and deliver around your schedule, not ours.',
    loader: () => import('../assets/lottie/branded/the-worker-is-standing-next-to-the-car.json')
  },
  {
    id: 'transparent',
    title: 'Transparent quotes, before you book',
    text: 'A guaranteed, itemized estimate for every service. No surprises, no hidden charges, no last-minute add-ons — ever.',
    loader: () => import('../assets/lottie/branded/the-worker-is-looking-at-the-car.json')
  },
  {
    id: 'ownership',
    title: 'We treat your car like our own',
    text: 'Our promise: you stay completely stress-free before and during the service, while we care for your car the way we’d care for ours.',
    loader: () => import('../assets/lottie/branded/the-boy-is-servicing-the-car.json')
  }
]

export default function WhyChooseUs() {
  const [active, setActive] = useState(0)

  return (
    <section id="why" className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center">
          <Reveal>
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-brand-primary">The CarQure difference</span>
          </Reveal>
          <TextReveal
            as="h2"
            text="Why car owners choose CarQure"
            className="mt-4 block text-3xl font-black tracking-tight text-brand-ink sm:text-4xl lg:text-5xl"
          />
        </div>

        <div className="mt-14 grid items-start gap-10 lg:grid-cols-[1fr_0.9fr]">
          {/* spotlight accordion */}
          <div className="space-y-3">
            {reasons.map((reason, i) => {
              const isActive = active === i
              return (
                <Reveal key={reason.id} delay={i * 0.05}>
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    onMouseEnter={() => setActive(i)}
                    aria-expanded={isActive}
                    className={`group w-full rounded-3xl p-6 text-left transition-all duration-500 ${
                      isActive
                        ? 'bg-brand-tint shadow-card ring-1 ring-brand-primary/20'
                        : 'bg-brand-surface hover:bg-brand-tint/60'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl text-sm font-black transition-all duration-500 ${
                          isActive ? 'bg-brand-primary text-white shadow-cta' : 'bg-white text-brand-ink-mute'
                        }`}
                      >
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <h3 className={`text-lg font-extrabold transition-colors duration-300 ${isActive ? 'text-brand-primary' : 'text-brand-ink'}`}>
                        {reason.title}
                      </h3>
                    </div>
                    <div
                      className={`grid transition-all duration-500 ease-out ${
                        isActive ? 'mt-3 grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <p className="overflow-hidden pl-14 leading-7 text-brand-ink-soft">{reason.text}</p>
                    </div>
                  </button>
                </Reveal>
              )
            })}
          </div>

          {/* illustration panel follows the active item */}
          <Reveal className="sticky top-28 hidden lg:block">
            <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-brand-tint to-brand-surface p-10 ring-1 ring-brand-surface-2">
              <div className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full bg-brand-primary/10 blur-2xl" aria-hidden="true" />
              {reasons.map((reason, i) => (
                <div key={reason.id} className={active === i ? 'block' : 'hidden'}>
                  <div className="rounded-3xl bg-white/80 p-6 shadow-card backdrop-blur">
                    <LazyLottie loader={reason.loader} className="h-72 w-full" />
                  </div>
                  <p className="mt-6 text-center text-sm font-bold uppercase tracking-[0.2em] text-brand-primary">
                    {reason.title}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
