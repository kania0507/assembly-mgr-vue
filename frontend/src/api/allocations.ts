import { api } from './client'

export const getAllocations = async (params: {
  page?: number
  limit?: number
  sort?: 'asc' | 'desc'
  productId?: string
  assemblyLineId?: string
}) => {
  const { data } = await api.get('/allocations', { params })
  return data
}

export const createAllocation = async (payload: any) => {
  const { data } = await api.post('/allocations', payload)
  return data
}

export const updateAllocation = async (id: string, payload: any) => {
  const { data } = await api.put(`/allocations/${id}`, payload)
  return data
}

export const deleteAllocation = async (id: string) => {
  const { data } = await api.delete(`/allocations/${id}`)
  return data
}