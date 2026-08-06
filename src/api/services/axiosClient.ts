import axios from 'axios'

const LOCAL_API_URL = 'http://localhost:3000'
const API_BASE_URL = import.meta.env.VITE_NAMUVI_BASE_URL ||  LOCAL_API_URL

const axiosClient = axios.create({
  baseURL: API_BASE_URL.replace(/\/$/, ''),
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
})

axiosClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('authToken')

  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`
  }

  return config
})

axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      console.warn('Unauthorized - removing stored authToken')
      try {
        localStorage.removeItem('authToken')
      } catch (e) {
        /* ignore if localStorage is unavailable */
      }
    }

    return Promise.reject(error)
  }
)

export default axiosClient
