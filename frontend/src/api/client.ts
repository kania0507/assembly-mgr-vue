import axios from 'axios'
import { useToast } from 'vue-toastification'

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  withCredentials: true
})

api.interceptors.response.use(
  res => res,
  err => {
    const toast = useToast()

    if (err.response?.status === 401) {
      window.location.href = '/login'
    }

    toast.error(err.response?.data?.message || 'Error')
    return Promise.reject(err)
  }
)