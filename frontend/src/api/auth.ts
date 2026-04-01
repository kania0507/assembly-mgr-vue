import { api } from './client'

export const login = async (payload: {
  email: string
  password: string
}) => {
  await api.post('/auth/login', payload)
}

export const getMe = async () => {
  const { data } = await api.get('/auth/me')
  return data
}

export const refresh = async () => {
  await api.post('/auth/refresh')
}

export const logout = async () => {
  await api.post('/auth/logout')
}