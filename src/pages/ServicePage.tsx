import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { type ServiceItem } from '../data/serviceTypes'
import { fetchServiceBySlug, fetchServices } from '../api/client'
import Reveal from '../components/Reveal'
import TextReveal from '../components/TextReveal'
import LazyLottie from '../components/LazyLottie'
import BookingForm from '../booking/BookingForm'
import FeatureHighlights from '../components/FeatureHighlights'
import CheckBadge from '../components/CheckBadge'
import { AppBottomBanner } from '../components/AppDownload'
import { createHighlights, getServiceFeatures } from '../data/serviceFeatures'
import { supportPhone, supportPhoneHref } from '../data/links'

const usps = [
  { icon: '🛡️', anim: 'icon-tilt', title: 'Transparent quote first', text: 'Itemized estimate before any work starts — no hidden charges.' },
  { icon: '🚗', anim: 'icon-drive-rtl', title: 'Doorstep pickup & delivery', text: 'We collect and return your car at your convenience, free.' },
  { icon: '📍', anim: 'icon-shake', title: 'Live tracking', text: 'Watch every step from pickup to quality check in the app.' },
  { icon: '💜', anim: 'icon-heartbeat', title: 'Like our own car', text: 'We treat your car like our own — you stay stress-free throughout.' }
]

export default function ServicePage() {
  const { slug } = useParams()
  const [service, setService] = useState<ServiceItem | null>(null)
  const [allServices, setAllServices] = useState<ServiceItem[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [slug])

  useEffect(() => {
    let active = true
    setIsLoading(true)

    async function loadService() {
      try {
        const [detail, catalogue] = await Promise.all([
          fetchServiceBySlug(slug ?? ''),
          fetchServices()
        ])

        if (!active) return

        const fallbackService = catalogue.find((item) => item.slug === slug) ?? null
        setService(detail ?? fallbackService)
        setAllServices(catalogue)
      } catch {
        if (!active) return
        setService(null)
        setAllServices([])
      } finally {
        if (active) setIsLoading(false)
      }
    }

    loadService()

    return () => {
      active = false
    }
  }, [slug])

  if (isLoading) {
    return <section className="bg-brand-surface py-24" />
  }

  if (!service) {
    return (
      <section className="bg-brand-surface py-24">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h1 className="text-3xl font-black text-brand-ink">Service not found</h1>
          <p className="mt-4 text-brand-ink-soft">Explore our available services below.</p>
          <Link
            to="/services"
            className="mt-6 inline-flex rounded-full bg-brand-primary px-7 py-3.5 text-sm font-bold text-white shadow-cta transition hover:bg-brand-primary-dark"
          >
            View all services
          </Link>
        </div>
      </section>
    )
  }

  const siblings = allServices.filter((s) => s.slug !== service.slug)
  const staticFeatures = getServiceFeatures(service.slug)
  const included = service.includedItems?.length ? service.includedItems : staticFeatures.included
  const highlights = service.highlights?.length ? createHighlights(service.highlights) : staticFeatures.highlights

  return (
    <main className="bg-white pb-24">
      {/* 1 — hero with inline booking form */}
      <section className="bg-gradient-to-b from-brand-tint to-white pb-14 pt-16">
        <div className="mx-auto grid max-w-7xl items-start gap-12 px-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <TextReveal
              immediate
              as="h1"
              text={service.title}
              className="mt-5 block text-4xl font-black tracking-tight text-brand-ink sm:text-5xl lg:text-6xl"
            />
            <Reveal immediate delay={0.2}>
              <p className="mt-5 max-w-xl text-lg leading-8 text-brand-ink-soft">{service.hero}</p>
            </Reveal>
            <Reveal immediate delay={0.35}>
              <p className="mt-6 flex items-baseline gap-3">
                <span className="text-4xl font-black text-brand-ink">₹{(service.price ?? 0).toLocaleString('en-IN')}</span>
                {service.strikePrice > (service.price ?? 0) && (
                  <>
                    <span className="text-lg text-brand-ink-mute line-through">₹{service.strikePrice.toLocaleString('en-IN')}</span>
                    <span className="rounded-full bg-brand-accent/15 px-3 py-1 text-xs font-bold text-brand-accent-dark">
                      {Math.round((1 - (service.price ?? 0) / service.strikePrice) * 100)}% off
                    </span>
                  </>
                )}
              </p>
            </Reveal>
            <Reveal immediate delay={0.5}>
              <a
                href={supportPhoneHref}
                className="mt-8 inline-flex rounded-full border-2 border-brand-surface-2 bg-white px-8 py-4 text-sm font-bold text-brand-ink transition duration-300 hover:-translate-y-1 hover:border-brand-primary hover:text-brand-primary"
              >
                Talk to us first — {supportPhone}
              </a>
            </Reveal>
          </div>

          <Reveal immediate delay={0.3}>
            <div className="rounded-[2rem] bg-white p-8 shadow-card ring-1 ring-brand-surface-2">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brand-primary">Book this service</p>
              <h2 className="mt-2 text-2xl font-extrabold text-brand-ink">Book {service.title}</h2>
              <div className="mt-6">
                <BookingForm service={service.title} submitLabel={`Book ${service.title}`} />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 2 — what's included: lottie left, details right */}
      <section className="mx-auto mt-20 lg:mt-28 max-w-7xl px-6">
        <Reveal>
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-brand-primary">What’s included</span>
        </Reveal>
        <TextReveal
          as="h2"
          text="Everything covered in this service"
          className="mt-3 block text-2xl font-black tracking-tight text-brand-ink sm:text-3xl"
        />
        <div className="mt-8 grid items-center gap-10 lg:grid-cols-2">
          <Reveal>
            <div className="rounded-[2rem] overflow-hidden bg-brand-surface ring-1 ring-brand-surface-2">
              {service.animationUrl ? (
                <LazyLottie animationUrl={service.animationUrl} className="h-[24rem] md:h-[28rem] w-full" />
              ) : service.imageUrl ? (
                <img src={service.imageUrl} alt={service.title} className="h-[24rem] md:h-[28rem] w-full object-contain" />
              ) : (
                <LazyLottie loader={service.icon} className="h-[24rem] md:h-[28rem] w-full" />
              )}
            </div>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2">
            {included.map((item, i) => (
              <Reveal key={item.name} delay={i * 0.06}>
                <div className="group h-full rounded-3xl bg-brand-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:bg-brand-tint hover:shadow-card">
                  <CheckBadge index={i} />
                  <p className="mt-4 font-bold text-brand-ink">{item.name}</p>
                  <p className="mt-1.5 text-sm leading-6 text-brand-ink-soft">{item.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* service highlights — icon-reveal cards */}
        {highlights.length > 0 && (
          <div className="mt-14">
            <Reveal>
              <span className="text-xs font-bold uppercase tracking-[0.3em] text-brand-primary">Service highlights</span>
            </Reveal>
            <TextReveal
              as="h3"
              text="Why this service stands out"
              className="mt-3 block text-xl font-black tracking-tight text-brand-ink sm:text-2xl"
            />
            <div className="mt-6">
              <FeatureHighlights items={highlights} />
            </div>
          </div>
        )}
      </section>

      {/* 3 — the CarQure USP section */}
      <section className="mx-auto mt-20 max-w-7xl px-6">
        <div className="rounded-[2.5rem] bg-brand-navy px-8 py-14 text-white sm:px-14">
          <Reveal>
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-brand-accent">The CarQure promise</span>
          </Reveal>
          <TextReveal
            as="h2"
            text="Why book this with CarQure?"
            className="mt-3 block text-2xl font-black tracking-tight sm:text-3xl"
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {usps.map((usp, i) => (
              <Reveal key={usp.title} delay={i * 0.06}>
                <div className="h-full rounded-3xl bg-white/5 p-6 ring-1 ring-white/10 transition-all duration-300 hover:-translate-y-1 hover:bg-white/10 hover:ring-brand-primary-light/40">
                  <span className="block h-10 w-16 overflow-hidden" aria-hidden="true">
                    <span className={`inline-block text-3xl ${usp.anim}`}>{usp.icon}</span>
                  </span>
                  <h3 className="mt-4 font-extrabold">{usp.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-white/60">{usp.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* app download promo — light glass panel, right after the promise section */}
      <AppBottomBanner theme="light" />

      {/* 4 — other services as chips */}
      <section className="mx-auto mt-20 max-w-7xl px-6">
        <Reveal>
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-brand-primary">Explore more</span>
        </Reveal>
        <TextReveal
          as="h2"
          text="Other services we do"
          className="mt-3 block text-2xl font-black tracking-tight text-brand-ink sm:text-3xl"
        />
        <Reveal className="mt-8">
          <div className="flex flex-wrap gap-3">
            {siblings.map((s) => (
              <Link
                key={s.slug}
                to={`/services/${s.slug}`}
                className="group inline-flex items-center gap-2 rounded-full bg-brand-surface px-5 py-3 text-sm font-bold text-brand-ink ring-1 ring-brand-surface-2 transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-tint hover:text-brand-primary hover:ring-brand-primary/30"
              >
                {s.title}
                <svg width="12" height="12" viewBox="0 0 14 14" fill="none" aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-0.5">
                  <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            ))}
          </div>
        </Reveal>

        {/* still confused CTA */}
        <Reveal className="mt-12">
          <div className="flex flex-col items-center justify-between gap-6 rounded-[2rem] bg-brand-tint px-8 py-10 ring-1 ring-brand-primary/15 sm:flex-row sm:px-12">
            <div>
              <h3 className="text-xl font-black text-brand-ink sm:text-2xl">Still confused what to select?</h3>
              <p className="mt-2 text-brand-ink-soft">We’re ready to help you pick the right service for your car.</p>
            </div>
            <a
              href={supportPhoneHref}
              className="shrink-0 rounded-full bg-brand-primary px-7 py-4 text-sm font-bold text-white shadow-cta transition duration-300 hover:-translate-y-0.5 hover:bg-brand-primary-dark"
            >
              📞 Call {supportPhone}
            </a>
          </div>
        </Reveal>
      </section>
    </main>
  )
}
