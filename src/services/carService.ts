import axiosClient from '../api/services/axiosClient'

export interface CarMake {
  id: string | number
  name?: string
  label?: string
  title?: string
  [key: string]: unknown
}

export interface CarModel extends CarMake {}

function normalizeList(value: unknown): CarMake[] {
  if (Array.isArray(value)) {
    return value as CarMake[]
  }

  if (value && typeof value === 'object') {
    const maybe = value as { data?: unknown; items?: unknown; results?: unknown }
    if (Array.isArray(maybe.data)) return maybe.data as CarMake[]
    if (Array.isArray(maybe.items)) return maybe.items as CarMake[]
    if (Array.isArray(maybe.results)) return maybe.results as CarMake[]
  }

  return []
}

let carMakesCache: CarMake[] | null = null
let carMakesPromise: Promise<CarMake[]> | null = null

const carService = {
  getCarMakes: async () => {
    if (carMakesCache) return carMakesCache
    if (carMakesPromise) return carMakesPromise

    carMakesPromise = axiosClient.get('api/v1/cars/makes')
      .then((response) => normalizeList(response.data))
      .catch(() => [])

    const result = await carMakesPromise
    if (carMakesCache === null) {
      carMakesCache = result
    }
    carMakesPromise = null
    return result
  },

  getCarModels: async (makeId: string | number) => {
    try {
      const response = await axiosClient.get(`api/v1/cars/models/${makeId}`)
      return normalizeList(response.data)
    } catch {
      return []
    }
  },

  createBooking: async (payload: Record<string, unknown>) => {
    try {
      const response = await axiosClient.post('api/v1/cars/add-with-user', payload)
      return response.data
    } catch {
      return { ok: false }
    }
  },
}

export default carService
