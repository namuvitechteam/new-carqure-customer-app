import React, { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import logoSrc from '../assets/logo.png'
import appleLogoSrc from '../assets/apple-logo.png'
import playstoreLogoSrc from '../assets/playstore.png'
import { appLinks } from '../data/links'
import { useBooking } from '../booking/BookingContext'
import { useCity } from '../context/CityContext'

const navLinks = [
  { label: 'Our Services', to: '/services' },
  { label: 'How it works', to: '/#how' },
  { label: 'Why CarQure', to: '/#why' },
  { label: 'Reviews', to: '/#reviews' },
  { label: 'Pricing', to: '/#pricing' }
]

const actionButtonClass =
  'inline-flex h-9 min-w-[6.4rem] items-center justify-center gap-1 whitespace-nowrap rounded-full px-2.5 py-1.5 text-xs font-semibold transition duration-300 sm:min-w-[6.8rem] sm:text-sm'

function DownloadDropdown({ compact = false }: { compact?: boolean }) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (!open) return
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', onClick)
    return () => document.removeEventListener('mousedown', onClick)
  }, [open])

  return (
    <div ref={ref} className="relative">
      {/* <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="menu"
        className={`${actionButtonClass} shrink-0 border border-brand-primary/25 bg-brand-tint text-brand-primary hover:border-brand-primary hover:bg-brand-tint-2 ${compact ? 'text-sm' : 'text-sm'}`}
      >
        Download
        <svg
          width="12"
          height="12"
          viewBox="0 0 12 12"
          fill="none"
          aria-hidden="true"
          className={`transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
        >
          <path d="M2.5 4.5L6 8l3.5-3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button> */}

      {open && (
        <div
          role="menu"
          className="absolute right-0 top-full z-50 mt-2 w-48 overflow-hidden rounded-2xl border border-brand-surface-2 bg-white p-1.5 shadow-card-hover"
        >
          <a
            role="menuitem"
            href={appLinks.ios}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-brand-ink transition hover:bg-brand-tint"
          >
            <img src={appleLogoSrc} alt="" aria-hidden="true" className="h-5 w-5 object-contain" draggable={false} /> iOS — App Store
          </a>
          <a
            role="menuitem"
            href={appLinks.android}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-brand-ink transition hover:bg-brand-tint"
          >
            <img src={playstoreLogoSrc} alt="" aria-hidden="true" className="h-5 w-5 object-contain" draggable={false} /> Android — Play Store
          </a>
        </div>
      )}
    </div>
  )
}
const capitalizeFirstLetter = (value?: string | null): string => {
  if (!value) return ''
  return value.charAt(0).toUpperCase() + value.slice(1)
}
const getCityDisplayName = (value?: string | null): string => {
  // Display-only formatting — never used for state, comparisons, or API values
  if (!value) return ''
  if (value.toLowerCase().includes('delhi')) return 'Delhi NCR'
  return capitalizeFirstLetter(value)
}

function CityDropdown() {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement | null>(null)
  const { selectedCity, setSelectedCity, cities } = useCity()

  useEffect(() => {
    if (!open) return
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', onClick)
    return () => document.removeEventListener('mousedown', onClick)
  }, [open])

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="menu"
        className={`${actionButtonClass} shrink-0 border border-brand-primary/25 bg-brand-tint text-brand-primary hover:border-brand-primary hover:bg-brand-tint-2`}
      >
       <span className="max-w-[6rem] truncate sm:max-w-[6.5rem]">{getCityDisplayName(selectedCity) || 'Select City'}</span>
        <svg
          width="12"
          height="12"
          viewBox="0 0 12 12"
          fill="none"
          aria-hidden="true"
          className={`transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
        >
          <path d="M2.5 4.5L6 8l3.5-3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 top-full z-50 mt-2 w-44 overflow-hidden rounded-2xl border border-brand-surface-2 bg-white p-1.5 shadow-card-hover"
        >
         {cities.map((city) => (
            <button
              key={city.city_id}
              type="button"
              role="menuitem"
              onClick={() => {
                setSelectedCity(city.city_name)
                setOpen(false)
              }}
              className="flex w-full items-center rounded-xl px-3 py-2.5 text-left text-sm font-medium text-brand-ink transition hover:bg-brand-tint"
            >
             {getCityDisplayName(city.city_name)}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { openBooking } = useBooking()
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [location])

  return (
    <header
      className={`sticky top-0 z-40 border-b bg-white/90 backdrop-blur-xl transition-all duration-300 ${
        scrolled ? 'border-brand-surface-2 shadow-[0_4px_20px_rgba(13,22,38,0.06)]' : 'border-transparent'
      }`}
    >
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 transition-all duration-300 sm:px-6 ${
          scrolled ? 'py-2.5' : 'py-4'
        }`}
      >
        <Link to="/" className="flex shrink-0 items-center">
          <img
            src={logoSrc}
            alt="CarQure"
            className={`w-auto shrink-0 transition-all duration-300 ${scrolled ? 'h-5 sm:h-9 lg:h-11' : 'h-5 sm:h-10 lg:h-[2.75rem]'}`}
          />
        </Link>

        {/* desktop nav */}
        <nav className="hidden items-center gap-7 text-sm font-semibold text-brand-ink-soft lg:flex">
          {navLinks.map((link) => (
            <Link key={link.label} to={link.to} className="transition hover:text-brand-primary">
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-1 sm:gap-3">
          {/* Book Now + Download stay OUTSIDE the hamburger on mobile */}
          <DownloadDropdown compact />
          <CityDropdown />
          <button
            type="button"
            onClick={() => openBooking()}
            className={`${actionButtonClass} bg-brand-primary font-bold text-white shadow-cta transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-primary-dark`}
          >
            Book Now
          </button>

          {/* hamburger — mobile only */}
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            className="shrink-0 rounded-full p-1.5 text-brand-ink transition hover:bg-brand-surface lg:hidden"
          >
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
              {menuOpen ? (
                <path d="M5 5l12 12M17 5L5 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              ) : (
                <path d="M3 6h16M3 11h16M3 16h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* mobile drawer */}
      <div
        className={`overflow-hidden border-t border-brand-surface-2 bg-white transition-all duration-300 lg:hidden ${
          menuOpen ? 'max-h-96' : 'max-h-0 border-t-0'
        }`}
      >
        <nav className="flex flex-col px-6 py-4">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              onClick={() => setMenuOpen(false)}
              className="border-b border-brand-surface-2 py-3.5 text-sm font-semibold text-brand-ink last:border-0"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}
