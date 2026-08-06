import React, { useEffect, useState } from 'react'
import type { ServiceItem } from '../data/serviceTypes'
import { ServiceCard } from '../components/ServicesGrid'
import { fetchServices } from '../api/client'
import Reveal from '../components/Reveal'
import TextReveal from '../components/TextReveal'
import SearchInput, { matchesService } from '../components/SearchInput'
import BookingForm from '../booking/BookingForm'
import { AppBottomBanner } from '../components/AppDownload'
import { supportPhone, supportPhoneHref } from '../data/links'

export default function OurServices() {
  const [activeTab, setActiveTab] = useState('All Services')
  const [query, setQuery] = useState('')
  const [services, setServices] = useState<ServiceItem[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    let active = true

    setIsLoading(true)
    fetchServices()
      .then((data) => {
        if (active) setServices(data)
      })
      .catch(() => {
        if (active) setServices([])
      })
      .finally(() => {
        if (active) setIsLoading(false)
      })

    return () => {
      active = false
    }
  }, [])

  const tabLabels = ['All Services', 'Service & Repair', 'Body & Paint', 'Detailing & Spa', 'AMC Plans']

  const searching = query.trim().length > 0
  const visible = searching
    ? services.filter((s) => matchesService(s, query))
    : activeTab === 'All Services'
      ? services
      : services.filter((s) => s.category === activeTab)

  useEffect(() => {
    if (activeTab === 'All Services') return
    if (tabLabels.includes(activeTab)) return
    setActiveTab('All Services')
  }, [activeTab])

  function selectTab(tab: string) {
    setQuery('')
    setActiveTab(tab)
  }

  return (
    <main className="bg-brand-surface pb-24">
      {/* page hero */}
      <section className="bg-gradient-to-b from-brand-tint to-brand-surface pb-12 pt-16">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <Reveal>
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-brand-primary">Our services</span>
          </Reveal>
          <TextReveal
            as="h1"
            text="Body. Bonnet. Beauty. All covered."
            className="mt-4 block text-4xl font-black tracking-tight text-brand-ink sm:text-5xl"
          />
          <Reveal className="mt-5">
            <p className="mx-auto max-w-xl text-lg text-brand-ink-soft">
              Every service comes with doorstep pickup, a transparent itemized quote and live tracking.
            </p>
          </Reveal>
        </div>
      </section>

      {/* category tabs + search */}
      <div className="sticky top-[57px] z-30 border-b border-brand-surface-2 bg-brand-surface/95 py-3 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="no-scrollbar flex gap-2 overflow-x-auto">
            {tabLabels.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => selectTab(tab)}
                aria-pressed={!searching && activeTab === tab}
                className={`shrink-0 whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-bold transition-all duration-300 ${
                  !searching && activeTab === tab
                    ? 'bg-brand-primary text-white shadow-cta'
                    : 'bg-white text-brand-ink-soft ring-1 ring-brand-surface-2 hover:text-brand-primary'
                }`}
              >
                {tab}
                <span className={`ml-2 text-xs ${!searching && activeTab === tab ? 'text-white/70' : 'text-brand-ink-mute'}`}>
                  {tab === 'All Services' ? services.length : services.filter((s) => s.category === tab).length}
                </span>
              </button>
            ))}
          </div>
          <SearchInput
            value={query}
            onChange={setQuery}
            placeholder="Search services…"
            className="w-full shrink-0 lg:w-80"
          />
        </div>
      </div>

      {/* cards */}
      <section className="mx-auto mt-10 max-w-7xl px-6">
        {isLoading ? (
          <div className="mt-12 h-6" />
        ) : visible.length > 0 ? (
          <div key={searching ? 'search' : activeTab} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((service, i) => (
              <Reveal key={service.id} delay={(i % 3) * 0.06}>
                <ServiceCard service={service} />
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="rounded-3xl bg-white p-10 text-center ring-1 ring-brand-surface-2">
            <p className="font-bold text-brand-ink">No services match “{query}”</p>
            <p className="mt-2 text-sm text-brand-ink-soft">
              Try another word, or call us at{' '}
              <a href={supportPhoneHref} className="font-semibold text-brand-primary">{supportPhone}</a>{' '}
              and we’ll point you to the right service.
            </p>
          </div>
        )}

        {/* booking form — for the undecided */}
        <Reveal className="mt-20">
          <div className="overflow-hidden rounded-[2.5rem] bg-brand-navy text-white">
            <div className="grid lg:grid-cols-2">
              <div className="relative px-8 py-12 sm:px-14">
                <div className="pointer-events-none absolute -left-16 -top-16 h-64 w-64 rounded-full bg-brand-primary/30 blur-3xl" aria-hidden="true" />
                <span className="relative text-xs font-bold uppercase tracking-[0.3em] text-brand-accent">Confused?</span>
                <TextReveal
                  as="h2"
                  text="Book a service now — our team will get back to you instantly."
                  className="relative mt-4 block text-3xl font-black leading-tight tracking-tight sm:text-4xl"
                />
                <p className="relative mt-5 max-w-md leading-8 text-white/60">
                  Not sure which service your car needs? Drop your details and a CarQure advisor
                  will call you right away, figure it out with you, and set everything up.
                </p>
                <a
                  href={supportPhoneHref}
                  className="relative mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-brand-navy transition duration-300 hover:-translate-y-0.5 hover:shadow-card-hover"
                >
                  📞 Or call {supportPhone}
                </a>
              </div>
              <div className="bg-white p-8 sm:p-12">
                <BookingForm submitLabel="Request a callback" />
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* app download — last section before the footer */}
      <AppBottomBanner />
    </main>
  )
}
