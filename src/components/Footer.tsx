import React from 'react'
import { Link } from 'react-router-dom'
import logoWhiteSrc from '../assets/logo white.png'
import appleLogoSrc from '../assets/apple-logo.png'
import playstoreLogoSrc from '../assets/playstore.png'
import { fetchServices } from '../api/client'
import type { ServiceItem } from '../data/serviceTypes'
import { useEffect, useState } from 'react'
import { appLinks, socialLinks, supportPhone, supportPhoneHref, supportEmail } from '../data/links'

const popularIds = ['complete-maintenance', 'body-care-services', 'complete-car-detailing', 'car-ac-service', 'ceramic-coating']

function usePopularServices() {
  const [items, setItems] = useState<ServiceItem[]>([])

  useEffect(() => {
    let active = true
    fetchServices()
      .then((data) => {
        if (!active) return
        setItems(data.filter((s) => popularIds.includes(s.id)))
      })
      .catch(() => {
        if (!active) return
        setItems([])
      })

    return () => {
      active = false
    }
  }, [])

  return items
}

export default function Footer() {
  const popularServices = usePopularServices()
  return (
    <footer className="bg-brand-navy text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-8 px-6 py-10 md:grid-cols-[1.3fr_1fr_0.9fr_1fr_1.1fr]">
        <div>
          <Link to="/" className="inline-block">
            <img src={logoWhiteSrc} alt="CarQure" className="h-14 w-auto lg:h-[4.5rem]" />
          </Link>
          <p className="mt-2 text-[10px] font-bold uppercase tracking-[0.25em] text-brand-accent">
            AutoCare. AnyTime. AnyWhere
          </p>
          <p className="mt-3 max-w-sm text-xs leading-6 text-slate-400">
            Premium car care and service booking platform with doorstep pickup and delivery.
          </p>
          <div className="mt-4 flex gap-2.5">
            {[
              { label: 'Facebook', href: socialLinks.facebook, glyph: 'f' },
              { label: 'Instagram', href: socialLinks.instagram, glyph: '◎' },
              { label: 'LinkedIn', href: socialLinks.linkedin, glyph: 'in' }
            ].map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={social.label}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/5 text-xs font-bold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-brand-primary"
              >
                {social.glyph}
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-[10px] font-bold uppercase tracking-[0.25em] text-slate-500">Popular services</h3>
          <div className="mt-4 space-y-2.5">
            {popularServices.map((service) => (
              <Link
                key={service.slug}
                to={`/services/${service.slug}`}
                className="block text-xs transition hover:text-brand-accent"
              >
                {service.title}
              </Link>
            ))}
            <Link to="/services" className="block text-xs font-bold text-brand-accent">
              All services →
            </Link>
          </div>
        </div>

        <div>
          <h3 className="text-[10px] font-bold uppercase tracking-[0.25em] text-slate-500">Policy</h3>
          <div className="mt-4 space-y-2.5">
            <Link to="/privacy-policy" className="block text-xs transition hover:text-brand-accent">Privacy Policy</Link>
            <Link to="/terms-and-conditions" className="block text-xs transition hover:text-brand-accent">Terms and Conditions</Link>
          </div>
        </div>

        <div>
          <h3 className="text-[10px] font-bold uppercase tracking-[0.25em] text-slate-500">Call and book appointment</h3>
          <a
            href={supportPhoneHref}
            className="mt-4 flex items-center gap-2.5 rounded-xl bg-white/5 px-3.5 py-2.5 transition duration-300 hover:-translate-y-0.5 hover:bg-brand-primary"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-primary/20 text-white">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M6.6 10.8c1.4 2.8 3.8 5.2 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.7 3.6.7.6 0 1 .4 1 1v3.5c0 .6-.4 1-1 1C10.6 21.2 2.8 13.4 2.8 4c0-.6.4-1 1-1H7.3c.6 0 1 .4 1 1 0 1.3.2 2.5.7 3.6.1.3.1.7-.2 1l-2.2 2.2z"
                  fill="currentColor"
                />
              </svg>
            </span>
            <span className="text-sm font-bold text-white">{supportPhone}</span>
          </a>
          <div className="mt-3 space-y-2 text-xs">
            <a href={`mailto:${supportEmail}`} className="block transition hover:text-brand-accent">{supportEmail}</a>
            <p className="text-slate-400">Chennai, Tamil Nadu, India</p>
          </div>
        </div>

        <div>
          <h3 className="text-[10px] font-bold uppercase tracking-[0.25em] text-slate-500">Get the app</h3>
          <div className="mt-4 space-y-2.5">
            <a
              href={appLinks.ios}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2.5 rounded-xl bg-white/5 px-3.5 py-2.5 transition duration-300 hover:-translate-y-0.5 hover:bg-white/10"
            >
              <img src={appleLogoSrc} alt="" aria-hidden="true" className="h-5 w-5 object-contain" draggable={false} />
              <span>
                <span className="block text-[9px] uppercase tracking-wide text-slate-500">Download on the</span>
                <span className="block text-xs font-bold text-white">App Store</span>
              </span>
            </a>
            <a
              href={appLinks.android}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2.5 rounded-xl bg-white/5 px-3.5 py-2.5 transition duration-300 hover:-translate-y-0.5 hover:bg-white/10"
            >
              <img src={playstoreLogoSrc} alt="" aria-hidden="true" className="h-5 w-5 object-contain" draggable={false} />
              <span>
                <span className="block text-[9px] uppercase tracking-wide text-slate-500">Get it on</span>
                <span className="block text-xs font-bold text-white">Google Play</span>
              </span>
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 px-6 py-4">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 text-center text-[11px] text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} Hue Touch. All rights reserved.</p>
          <p>
            A product from{' '}
            <a href="https://huetouch.com/" target="_blank" rel="noreferrer" className="font-semibold text-slate-400 hover:text-white">
              Hue Touch Technologies
            </a>{' '}
            · Technical partner{' '}
            <a href="https://namuvi.com" target="_blank" rel="noreferrer" className="font-semibold text-slate-400 hover:text-white">
              NAMUVI Technologies
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
