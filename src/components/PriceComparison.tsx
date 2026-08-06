import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Reveal from './Reveal'
import TextReveal from './TextReveal'
import { fetchServices } from '../api/client'
import type { ServiceItem } from '../api/client'
import { useBooking } from '../booking/BookingContext'

export default function PriceComparison() {
  const { openBooking } = useBooking()
  const [rows, setRows] = useState<{ service: ServiceItem; oemPrice: number }[]>([])

  useEffect(() => {
    let active = true
    fetchServices()
      .then((data) => {
        if (!active) return

        const mapped = data.slice(0, 6).map((service) => ({
          service,
          oemPrice: service.strikePrice ?? service.price ?? 0
        }))

        setRows(mapped)
      })
      .catch(() => {
        if (!active) return
        setRows([])
      })

    return () => {
      active = false
    }
  }, [])

  return (
    <section id="pricing" className="bg-brand-surface py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center">
          <Reveal>
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-brand-primary">Transparent pricing</span>
          </Reveal>
          <TextReveal
            as="h2"
            text="Fair prices. No surprises."
            className="mt-4 block text-3xl font-black tracking-tight text-brand-ink sm:text-4xl lg:text-5xl"
          />
          <Reveal className="mt-4">
            <p className="mx-auto max-w-xl text-brand-ink-soft">
              Guaranteed itemized quotes before you book — here’s what you save with CarQure.
            </p>
          </Reveal>
        </div>

        <Reveal className="mt-12 overflow-hidden rounded-[2rem] bg-white shadow-card ring-1 ring-brand-surface-2">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead>
                <tr className="border-b border-brand-surface-2 bg-brand-surface/60 text-brand-ink-mute">
                  <th className="px-6 py-4 font-semibold">Service</th>
                  <th className="px-6 py-4 font-semibold">Market price</th>
                  <th className="px-6 py-4 font-semibold">CarQure price</th>
                  <th className="px-6 py-4 font-semibold">You save</th>
                  <th className="px-6 py-4 font-semibold">OEM Pricing</th>
                  <th className="px-6 py-4" />
                </tr>
              </thead>
              <tbody>
                {rows.map(({ service, oemPrice }) => (
                  <tr key={service.id} className="group border-b border-brand-surface-2 transition-colors last:border-0 hover:bg-brand-tint/40">
                    <td className="px-6 py-4">
                      <Link to={`/services/${service.slug}`} className="font-bold text-brand-ink transition group-hover:text-brand-primary">
                        {service.title}
                      </Link>
                    </td>
                    <td className="px-6 py-4 text-brand-ink-mute line-through">₹{(service.strikePrice ?? 0).toLocaleString('en-IN')}</td>
                    <td className="px-6 py-4 text-base font-extrabold text-brand-ink">₹{(service.price ?? 0).toLocaleString('en-IN')}</td>
                    <td className="px-6 py-4">
                      <span className="rounded-full bg-brand-accent/15 px-3 py-1 text-xs font-bold text-brand-accent-dark">
                        {service.strikePrice && service.strikePrice > 0 ? Math.round((1 - (service.price ?? 0) / service.strikePrice) * 100) : 0}%
                      </span>
                    </td>
                    <td className="px-6 py-4 text-brand-ink-mute">
                      ₹{oemPrice.toLocaleString('en-IN')}
                      <span className="ml-1.5 text-[11px] text-brand-ink-mute/70">(dealership est.)</span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button
                        type="button"
                        onClick={() => openBooking(service.title)}
                        className="rounded-full bg-brand-primary/10 px-5 py-2 text-xs font-bold text-brand-primary transition-all duration-300 hover:bg-brand-primary hover:text-white lg:opacity-0 lg:group-hover:opacity-100"
                      >
                        Book
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>

        <Reveal className="mt-6 text-center">
          <Link to="/services" className="inline-block text-sm font-bold text-brand-primary underline-offset-4 hover:underline">
            See all services and prices →
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
 
