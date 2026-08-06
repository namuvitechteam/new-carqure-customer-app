import React, { useEffect, useMemo, useState } from 'react'
import logoSrc from '../assets/logo.png'
import chennaiFallback from '../assets/ChennaiImg.png'
import delhiFallback from '../assets/DelhiImg.png'
import { useCity, type City } from '../context/CityContext'

function isUsableImageSource(value?: string): boolean {
  if (!value) return false

  const trimmed = value.trim()
  if (!trimmed) return false
  if (['null', 'undefined', 'none', 'false'].includes(trimmed.toLowerCase())) return false

  return true
}

function getCityFallbackImage(cityName: string): string {
  const name = cityName.toLowerCase()
  if (name.includes('delhi')) return delhiFallback
  if (name.includes('chennai')) return chennaiFallback
  return chennaiFallback
}

function resolveCityImage(city: City): string {
  if (isUsableImageSource(city.city_image)) return city.city_image!

  return getCityFallbackImage(city.city_name)
}

function getCityDisplayName(cityName: string): string {
  // Display-only formatting — never used for state, comparisons, or API values
  const lower = cityName.toLowerCase()
  if (lower.includes('delhi')) return 'Delhi NCR'
  return cityName.charAt(0).toUpperCase() + cityName.slice(1).toLowerCase()
}

export default function LocationPopup() {
  const { selectedCity, setSelectedCity, cities, citiesLoading, citiesError } = useCity()
  const [pendingCity, setPendingCity] = useState<string>('')

  useEffect(() => {
    if (!cities.length) return
    setPendingCity((current) => current || cities[0].city_name)
  }, [cities])

  const hasSelection = Boolean(selectedCity)

  const cityCards = useMemo(() => cities, [cities])

  if (hasSelection) return null

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/70 px-4 py-8 backdrop-blur-sm">
      <div className="w-full max-w-3xl rounded-[2rem] border border-white/20 bg-white p-6 shadow-2xl sm:p-8 lg:p-10">
        <div className="flex flex-col items-center text-center">
          <img src={logoSrc} alt="CarQure" className="h-14 w-auto sm:h-16" />

          <h2 className="mt-6 text-2xl font-bold text-brand-ink sm:text-3xl">Select Your City</h2>
          <p className="mt-3 max-w-2xl text-sm text-brand-ink-soft sm:text-base">
            Choose your city to view available services, pricing, and offers.
          </p>

          {citiesError ? (
            <p className="mt-4 text-sm text-red-500">{citiesError}</p>
          ) : (
            <div className="mt-8 grid w-full gap-4 md:grid-cols-2">
              {citiesLoading && !cityCards.length ? (
                <div className="col-span-full rounded-2xl border border-dashed border-brand-surface-2 p-8 text-sm text-brand-ink-soft">
                  Loading cities...
                </div>
              ) : (
                cityCards.map((city) => {
                  const isSelected = pendingCity === city.city_name
                  return (
                    <button
                      key={city.city_id}
                      type="button"
                      onClick={() => setPendingCity(city.city_name)}
                      className={`group relative overflow-hidden rounded-[1.5rem] border-2 bg-white p-0 text-left transition-all ${
                        isSelected
                          ? 'border-brand-primary shadow-[0_10px_30px_rgba(0,0,0,0.12)]'
                          : 'border-brand-surface-2 hover:border-brand-primary/50'
                      }`}
                    >
                      <div className="relative h-44 w-full overflow-hidden sm:h-52">
                        <img
                          src={resolveCityImage(city)}
                          alt={city.city_name}
                          onError={(event) => {
                            const target = event.currentTarget
                            if (target.getAttribute('data-fallback-applied') === 'true') return

                            target.setAttribute('data-fallback-applied', 'true')
                            target.src = getCityFallbackImage(city.city_name)
                          }}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                        />
                        {isSelected ? (
                          <div className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-brand-primary text-white shadow-lg">
                            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
                              <path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                          </div>
                        ) : null}
                      </div>
                    <div className="px-4 py-4">
                        <h3 className="text-lg font-semibold text-brand-ink">{getCityDisplayName(city.city_name)}</h3>
                      </div>
                    </button>
                  )
                })
              )}
            </div>
          )}

          <button
            type="button"
            onClick={() => {
              if (pendingCity) setSelectedCity(pendingCity)
            }}
            className="mt-8 inline-flex w-full max-w-sm items-center justify-center rounded-full bg-brand-primary px-5 py-3.5 text-base font-semibold text-white shadow-cta transition hover:bg-brand-primary-dark"
          >
            Continue →
          </button>
        </div>
      </div>
    </div>
  )
}
