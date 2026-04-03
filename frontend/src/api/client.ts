import axios from 'axios'
import { getCsrf } from './csrf'

let errorHandler: ((message: string) => void) | null = null

export const onApiError = (fn: (message: string) => void) => {
  errorHandler = fn
}

const emitError = (msg: string) => {
  if (errorHandler) errorHandler(msg)
}

export const api = axios.create({
  // baseURL: import.meta.env.VITE_API_URL,
  baseURL: 'http://localhost:3000/api',
  timeout: 10000,
  withCredentials: true
})


api.interceptors.request.use((config) => {
  const csrf = getCsrf()

  if (csrf && config.headers) {
    config.headers['X-CSRF-Token'] = csrf
  }

  return config
})


api.interceptors.response.use(
  res => res,
  async (err) => {
    const original = err.config

    // nie dla refresh dla auth endpointów
    const isAuthRoute = original.url?.includes('/auth/')

    if (
      err.response?.status === 401 &&
      !original._retry &&
      !isAuthRoute
    ) {
      original._retry = true

      try {
        console.log('❌ REFRESH FAIL → LOGIN')
        await api.post('/auth/refresh')
        return api(original)
      } catch {
        console.log('❌ REFRESH FAIL → LOGIN')
        window.location.href = '/login'
      }
    }

    return Promise.reject(err)
  }
);

/*

api.interceptors.response.use(
  res => res,
  async (err) => {
    const original = err.config

    if (
      err.response?.status === 401 &&
      !original._retry &&
      !original.url.includes('/auth/')
    ) {
      original._retry = true

      try {
        await api.post('/auth/refresh')
        return api(original)
      } catch {
        window.location.href = '/login'
      }
    }

    return Promise.reject(err)
  }
);


//
api.interceptors.request.use((config) => {
  const csrf = getCsrf()

  if (config.headers && csrf) {
    config.headers['X-CSRF-Token'] = csrf
  }

  return config
});

let csrfReady = false

export const setCsrfReady = () => {
  csrfReady = true
}

api.interceptors.request.use(async (config) => {
  if (!csrfReady) {
    // blokujemy requesty dopóki csrf nie gotowe
    await new Promise(res => setTimeout(res, 50))
  }

  const csrf = getCsrf()

  if (config.headers && csrf) {
    config.headers['X-CSRF-Token'] = csrf
  }

  return config
});  */