import axios from 'axios'
import { useToast } from 'vue-toastification'

let token: string | null = null

export const setToken = (t: string | null) => {
  token = t
}

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL
})

api.interceptors.request.use((config) => {
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

api.interceptors.response.use(
  res => res,
  err => {
    const toast = useToast()

    if (err.response?.status === 401) {
      token = null
      window.location.href = '/login'
    }

    toast.error(err.response?.data?.message || 'Error')
    return Promise.reject(err)
  }
)