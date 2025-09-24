import axios from 'axios'

// Use same-origin in dev to leverage Vite proxy; override with VITE_API_BASE_URL if needed
const baseURL = import.meta.env.VITE_API_BASE_URL || ''

export const httpClient = axios.create({
  baseURL,
  headers: {
    'Content-Type': 'application/json'
  },
  timeout: 15000
})

httpClient.interceptors.response.use(
  (response) => response,
  (error) => {
    // Normalize error shape
    const normalized = new Error(
      error?.response?.data?.message || error?.message || 'Request failed'
    )
    normalized.response = error?.response
    normalized.status = error?.response?.status
    normalized.data = error?.response?.data
    return Promise.reject(normalized)
  }
)

export default httpClient


