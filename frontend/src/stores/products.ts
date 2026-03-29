import { defineStore } from 'pinia'
import * as api from '../api/products'

export const useProductsStore = defineStore('products', {
  state: () => ({
    items: [] as any[]
  }),

  actions: {
    async fetchAll() {
      this.items = await api.getProducts()
    }
  }
})