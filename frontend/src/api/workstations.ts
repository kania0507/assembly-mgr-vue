import { api } from './client'

export const getWorkstations = async () => {
  const { data } = await api.get('/workstations')
  return data
}

export const createWorkstation = async (payload: any) => {
  const { data } = await api.post('/workstations', payload)
  return data
}

export const updateWorkstation = async (id: string, payload: any) => {
  const { data } = await api.put(`/workstations/${id}`, payload)
  return data
}

export const deleteWorkstation = async (id: string) => {
  const { data } = await api.delete(`/workstations/${id}`)
  return data
}