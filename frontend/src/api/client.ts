import axios from 'axios'
import { useToast } from 'vue-toastification'

export const api = axios.create({
  baseURL: 'http://localhost:3000/api',
  withCredentials: true
})

api.interceptors.response.use(
  res => res,
  err => {
    const toast = useToast()

    if (err.response?.data?.message) {
      toast.error(err.response.data.message)
    } else {
      toast.error('Unexpected error')
    }

    return Promise.reject(err)
  }
)