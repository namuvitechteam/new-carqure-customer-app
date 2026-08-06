import React, { useState } from 'react'
import Reveal from './Reveal'
import TextReveal from './TextReveal'
import { testimonials } from '../data/testimonials'
import { appLinks } from '../data/links'
import playstoreLogoSrc from '../assets/playstore.png'

const avatarColors = ['#5A2BE6', '#7B6BF0', '#0E9F6E', '#0D1626', '#9333EA', '#2563EB', '#0891B2', '#C026D3']

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} width="16" height="16" viewBox="0 0 20 20" aria-hidden="true">
          <path
            d="M10 1.5l2.6 5.3 5.9.9-4.2 4.1 1 5.8L10 14.9l-5.3 2.7 1-5.8L1.5 7.7l5.9-.9L10 1.5z"
            fill={i < count ? '#F5B301' : '#E5E7EB'}
          />
        </svg>
      ))}
    </div>
  )
}

function TestimonialCard({ name, stars, date, text, color }: { name: string; stars: number; date: string; text: string; color: string }) {
  const [expanded, setExpanded] = useState(false)
  const isLong = text.length > 140

  return (
    <div className="group flex h-full flex-col rounded-3xl bg-brand-surface p-6 ring-1 ring-transparent transition-all duration-300 hover:-translate-y-1.5 hover:bg-white hover:shadow-card-hover hover:ring-brand-primary/15">
      <div className="flex items-center gap-3">
        <span
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-lg font-bold text-white transition-transform duration-300 group-hover:scale-110"
          style={{ backgroundColor: color }}
          aria-hidden="true"
        >
          {name.charAt(0)}
        </span>
        <div>
          <p className="font-bold text-brand-ink">{name}</p>
          <p className="text-xs text-brand-ink-mute">{date}</p>
        </div>
      </div>
      <div className="mt-4">
        <Stars count={stars} />
      </div>
      <p className={`mt-3 text-sm leading-6 text-brand-ink-soft ${expanded ? '' : 'line-clamp-4'}`}>{text}</p>
      {isLong && (
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="mt-2 self-start text-sm font-semibold text-brand-primary underline-offset-2 hover:underline"
        >
          {expanded ? 'Show less' : 'Read more'}
        </button>
      )}
    </div>
  )
}

export default function Testimonials() {
  return (
    <section id="reviews" className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <Reveal>
              <span className="text-xs font-bold uppercase tracking-[0.3em] text-brand-primary">Loved by car owners</span>
            </Reveal>
            <TextReveal
              as="h2"
              text="Real reviews from the CarQure app"
              className="mt-4 block max-w-xl text-3xl font-black tracking-tight text-brand-ink sm:text-4xl lg:text-5xl"
            />
          </div>
          <Reveal>
            <a
              href={appLinks.android}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-3 rounded-2xl bg-brand-navy px-5 py-3.5 text-white transition duration-300 hover:-translate-y-0.5 hover:shadow-card-hover"
            >
              <img src={playstoreLogoSrc} alt="" aria-hidden="true" className="h-7 w-7 object-contain" draggable={false} />
              <span className="text-left">
                <span className="block text-[11px] uppercase tracking-wide text-white/60">4.4★ on Google Play</span>
                <span className="block text-sm font-bold">See all reviews</span>
              </span>
            </a>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {testimonials.map((review, i) => (
            <Reveal key={review.id} delay={(i % 4) * 0.08}>
              <TestimonialCard {...review} color={avatarColors[i % avatarColors.length]} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
