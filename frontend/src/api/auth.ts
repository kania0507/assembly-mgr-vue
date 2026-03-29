import { api } from './client'

export const login = async (payload: {
  email: string
  password: string
}) => {
  const { data } = await api.post('/auth/login', payload)
  return data
}