import { api } from './client'

export const getAssemblyLines = async () => {
  const { data } = await api.get('/assembly-lines')
  return data
}

export const createAssemblyLine = async (payload: any) => {
  const { data } = await api.post('/assembly-lines', payload)
  return data
}

export const deleteAssemblyLine = async (id: string) => {
  await api.delete(`/assembly-lines/${id}`)
}