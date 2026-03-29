import { api } from './client'

export const login = async (payload: {
  email: string
  password: string
}) => {
  const { data } = await api.post('/auth/login', payload)
  return data
}

export const logout = async () => {
  await api.post('/auth/logout')
}

export const me = async () => {
  const { data } = await api.get('/auth/me')
  return data
}