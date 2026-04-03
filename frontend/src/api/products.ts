import { api } from './client'

export const getProducts = async () => {
  const { data } = await api.get('/products')
  return data
}

export const createProduct = async (payload: any) => {
  const { data } = await api.post('/products', payload)
  return data
}

export const updateProduct = async (id: Number, payload: any) => {
  const { data } = await api.put(`/products/${id}`, payload)
  return data
}

export const deleteProduct = async (id: Number) => {
  await api.delete(`/products/${id}`)
}