import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'
import axiosClient from '../api/services/axiosClient'

export interface City {
  city_id: number
  city_name: string
  city_image?: string
}

interface CityContextValue {
  selectedCity: string | null
  setSelectedCity: (city: string) => void
  cities: City[]
  citiesLoading: boolean
  citiesError: string
}

interface StatesCitiesResponse {
  success?: boolean
  data?: Array<{
    cities?: Array<{
      city_id?: number
      city_name?: string
      city_image?: string
    }>
  }>
}

// Module-level cache/promise to avoid duplicate requests (React StrictMode mounts twice)
let statesCitiesCache: StatesCitiesResponse['data'] | null = null
let statesCitiesPromise: Promise<any> | null = null

const CityContext = createContext<CityContextValue | undefined>(undefined)

export function CityProvider({ children }: { children: React.ReactNode }) {
  const [selectedCity, setSelectedCityState] = useState<string | null>(() => {
    if (typeof window === 'undefined') return null
    return window.localStorage.getItem('carqure_selected_city')
  })
  const [cities, setCities] = useState<City[]>([])
  const [citiesLoading, setCitiesLoading] = useState(true)
  const [citiesError, setCitiesError] = useState('')

  useEffect(() => {
    let isMounted = true

    async function loadCities() {
      setCitiesLoading(true)
      setCitiesError('')

      try {
        const token = typeof window !== 'undefined' ? window.localStorage.getItem('authToken') : null

        // Use cached payload if available
        if (statesCitiesCache) {
          const payload = { data: statesCitiesCache }
          const flattenedCities: City[] = []
          if (Array.isArray(payload.data)) {
            payload.data.forEach((state: { cities?: Array<{ city_id?: number; city_name?: string; city_image?: string }> }) => {
              if (!Array.isArray(state.cities)) return

              state.cities.forEach((city: { city_id?: number; city_name?: string; city_image?: string }) => {
                if (!city.city_name) return
                flattenedCities.push({
                  city_id: city.city_id ?? flattenedCities.length + 1,
                  city_name: city.city_name,
                  city_image: city.city_image
                })
              })
            })
          }

          if (isMounted) {
            setCities(flattenedCities)
            setCitiesLoading(false)
          }

          return
        }

        // If a fetch is already in progress, wait for it instead of starting another
        if (!statesCitiesPromise) {
          statesCitiesPromise = axiosClient
            .get<StatesCitiesResponse>('/api/v1/auth/states-cities', {
              headers: token ? { Authorization: `Bearer ${token}` } : undefined
            })
            .then((resp) => {
              // store the inner `data` array in the cache
              statesCitiesCache = resp.data.data ?? null
              statesCitiesPromise = null
              return resp
            })
            .catch((err) => {
              statesCitiesPromise = null
              throw err
            })
        }

        const response = await statesCitiesPromise
        const payload = response.data
        const flattenedCities: City[] = []

        if (Array.isArray(payload.data)) {
          payload.data.forEach((state: { cities?: Array<{ city_id?: number; city_name?: string; city_image?: string }> }) => {
            if (!Array.isArray(state.cities)) return

            state.cities.forEach((city: { city_id?: number; city_name?: string; city_image?: string }) => {
              if (!city.city_name) return
              flattenedCities.push({
                city_id: city.city_id ?? flattenedCities.length + 1,
                city_name: city.city_name,
                city_image: city.city_image
              })
            })
          })
        }

        if (isMounted) {
          setCities(flattenedCities)
          setCitiesLoading(false)
        }
      } catch (error) {
        if (isMounted) {
          setCitiesError(error instanceof Error ? error.message : 'Unable to load cities')
          setCitiesLoading(false)
        }
      }
    }

    void loadCities()

    return () => {
      isMounted = false
    }
  }, [])

  const setSelectedCity = (city: string) => {
    setSelectedCityState(city)
    if (typeof window !== 'undefined') {
      window.localStorage.setItem('carqure_selected_city', city)
    }
  }

  const value = useMemo<CityContextValue>(
    () => ({
      selectedCity,
      setSelectedCity,
      cities,
      citiesLoading,
      citiesError
    }),
    [cities, citiesError, citiesLoading, selectedCity]
  )

  return <CityContext.Provider value={value}>{children}</CityContext.Provider>
}

export function useCity() {
  const context = useContext(CityContext)

  return (
    context ?? {
      selectedCity: null,
      setSelectedCity: () => undefined,
      cities: [],
      citiesLoading: false,
      citiesError: ''
    }
  )
}
