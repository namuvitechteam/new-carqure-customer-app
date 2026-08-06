import React, { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import type { ServiceItem } from '../api/client'
import { fetchServices } from '../api/client'
import Reveal from './Reveal'
import TextReveal from './TextReveal'
import LazyLottie from './LazyLottie'
import SearchInput, { matchesService } from './SearchInput'
import { useBooking } from '../booking/BookingContext'

const INITIAL_COUNT = 8

/** Card with a cursor-following glow + 3D tilt on hover. */
export function ServiceCard({ service, compact = false }: { service: ServiceItem; compact?: boolean }) {
  const cardRef = useRef<HTMLDivElement | null>(null)
  const { openBooking } = useBooking()

  function handleMove(e: React.MouseEvent) {
    const card = cardRef.current
    if (!card) return
    const rect = card.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    card.style.setProperty('--glow-x', `${x}px`)
    card.style.setProperty('--glow-y', `${y}px`)
    const rx = ((y - rect.height / 2) / rect.height) * -6
    const ry = ((x - rect.width / 2) / rect.width) * 6
    card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`
  }

  function handleLeave() {
    const card = cardRef.current
    if (card) card.style.transform = ''
  }

  const discountPercent = service.strikePrice && service.strikePrice > 0
    ? Math.round((1 - (service.price ?? 0) / service.strikePrice) * 100)
    : 0

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`group relative flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-card ring-1 ring-brand-surface-2 transition-shadow duration-300 hover:shadow-card-hover ${
        compact ? 'p-4' : 'p-6'
      }`}
      style={{ transition: 'transform 0.2s ease-out, box-shadow 0.3s' }}
    >
      {/* cursor glow */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: 'radial-gradient(280px circle at var(--glow-x, 50%) var(--glow-y, 50%), rgba(90,43,230,0.08), transparent 60%)'
        }}
      />
      <Link to={`/services/${service.slug}`} className="flex flex-1 flex-col">
        <div className={`overflow-hidden rounded-2xl bg-brand-surface transition-colors duration-300 group-hover:bg-brand-tint ${compact ? 'p-2' : 'mt-4 p-3'}`}>
          {service.animationUrl ? (
            <LazyLottie animationUrl={service.animationUrl} className={compact ? 'h-20 w-full' : 'h-36 w-full'} />
          ) : service.imageUrl ? (
            <img src={service.imageUrl} alt={service.title} className={`${compact ? 'h-20' : 'h-36'} w-full object-contain`} />
          ) : (
            <LazyLottie loader={service.icon} className={compact ? 'h-20 w-full' : 'h-36 w-full'} />
          )}
        </div>
        <h3 className={`font-extrabold text-brand-ink transition-colors group-hover:text-brand-primary ${compact ? 'mt-3 text-base leading-snug' : 'mt-5 text-xl'}`}>
          {service.title}
        </h3>
        {!compact && <p className="mt-2 text-sm leading-6 text-brand-ink-soft">{service.description}</p>}
        <p className={`flex items-baseline gap-2 ${compact ? 'mt-2' : 'mt-3'}`}>
          <span className={`font-black text-brand-ink ${compact ? 'text-base' : 'text-xl'}`}>₹{(service.price ?? 0).toLocaleString('en-IN')}</span>
          <span className={`text-brand-ink-mute line-through ${compact ? 'text-xs' : 'text-sm'}`}>₹{(service.strikePrice ?? 0).toLocaleString('en-IN')}</span>
          {compact && service.markupPercent ? (
            <span className="rounded-full bg-brand-accent/15 px-2 py-0.5 text-[11px] font-bold text-brand-accent-dark">
              {service.markupPercent}% off
            </span>
          ) : null}
          {!compact && (
            <span className="rounded-full bg-brand-accent/15 px-2 py-0.5 text-[11px] font-bold text-brand-accent-dark">
              {discountPercent}% off
            </span>
          )}
        </p>
      </Link>
      <button
        type="button"
        onClick={() => openBooking(service.title)}
        className={`mt-3 self-start rounded-full border-2 border-brand-primary bg-transparent px-5 font-bold text-brand-primary transition duration-300 hover:-translate-y-0.5 hover:bg-brand-primary hover:text-white hover:shadow-cta ${
          compact ? 'py-2 text-xs' : 'py-2.5 text-sm'
        }`}
      >
        Book Now
      </button>
    </div>
  )
}

export default function ServicesGrid() {
  const [showAll, setShowAll] = useState(false)
  const [query, setQuery] = useState('')
  const [serviceList, setServiceList] = useState<ServiceItem[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    let active = true

    setIsLoading(true)
    fetchServices()
      .then((data) => {
        if (active) {
          setServiceList(data)
          setIsLoading(false)
        }
      })
      .catch(() => {
        if (active) {
          setServiceList([])
          setIsLoading(false)
        }
      })

    return () => {
      active = false
    }
  }, [])

  const searching = query.trim().length > 0
  const matched = searching ? serviceList.filter((s) => matchesService(s, query)) : serviceList
  const visible = searching || showAll ? matched : matched.slice(0, INITIAL_COUNT)

  return (
    <section id="services" className="bg-brand-surface py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center">
          <Reveal>
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-brand-primary">Our Services</span>
          </Reveal>
          <TextReveal
            as="h2"
            text="Every care your car needs"
            className="mt-4 block text-3xl font-black tracking-tight text-brand-ink sm:text-4xl lg:text-5xl"
          />
          <Reveal className="mt-4">
            <p className="mx-auto max-w-xl text-brand-ink-soft">
              Doorstep pickup, a transparent itemized quote and live tracking — on every single service.
            </p>
          </Reveal>
          {/* search — 6 of 12 columns, centered */}
          <Reveal className="mt-8">
            <div className="grid grid-cols-12">
              <SearchInput
                value={query}
                onChange={setQuery}
                placeholder="Search a service — e.g. AC, detailing, denting…"
                className="col-span-12 sm:col-span-8 sm:col-start-3 lg:col-span-6 lg:col-start-4"
              />
            </div>
          </Reveal>
        </div>

        {isLoading && serviceList.length === 0 ? (
          <div className="mt-12 h-4" />
        ) : visible.length > 0 ? (
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {visible.map((service, i) => (
              <Reveal key={service.id} delay={(i % 4) * 0.06}>
                <ServiceCard service={service} compact />
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="mt-12 rounded-3xl bg-white p-10 text-center ring-1 ring-brand-surface-2">
            <p className="font-bold text-brand-ink">No services match “{query}”</p>
            <p className="mt-2 text-sm text-brand-ink-soft">
              Try another word, or call us at{' '}
              <a href="tel:+919445594488" className="font-semibold text-brand-primary">+91 94455 94488</a>{' '}
              and we’ll point you to the right service.
            </p>
          </div>
        )}

        {!searching && !showAll && (
          <Reveal className="mt-10 text-center">
            <button
              type="button"
              onClick={() => setShowAll(true)}
              className="inline-flex items-center gap-2 rounded-full border-2 border-brand-primary px-8 py-3.5 text-sm font-bold text-brand-primary transition duration-300 hover:-translate-y-0.5 hover:bg-brand-primary hover:text-white"
            >
              View all {serviceList.length} services
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <path d="M7 2v10M2 7l5 5 5-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </Reveal>
        )}
      </div>
    </section>
  )
}
