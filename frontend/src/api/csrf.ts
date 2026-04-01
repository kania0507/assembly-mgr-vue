import { api } from './client'
// import { setCsrfReady } from './client'

let csrfToken: string | null = null

export const fetchCsrf = async () => {
  const res = await api.get('/csrf')
  csrfToken = res.data.csrfToken
  // setCsrfReady()
}

export const getCsrf = () => csrfToken