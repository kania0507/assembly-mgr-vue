import { defineStore } from 'pinia'
import * as api from '../api/products'

export const useProductsStore = defineStore('products', {
  state: () => ({
    items: [] as any[],
    loading: false,
    actionLoading: false
  }),

  actions: {
    async fetchAll() {
      this.loading = true

      try {
        const data = await api.getProducts()
        this.items = data
      } catch (e) {
        this.items = []
        throw e 
      } finally {
        this.loading = false
      }
    },

    async create(payload: any) {
      this.actionLoading = true

      try {
        const created = await api.createProduct(payload)
        this.items.push(created)
        return created
      } finally {
        this.actionLoading = false
      }
    },

    async update(id: number, payload: any) {
      this.actionLoading = true

      try {
        const updated = await api.updateProduct(id, payload)

        const idx = this.items.findIndex(i => Number(i.id) === Number(id))
        if (idx !== -1) {
          this.items[idx] = updated
        }

        return updated
      } finally {
        this.actionLoading = false
      }
    },

    async remove(id: number) {
      this.actionLoading = true

      try {
        await api.deleteProduct(id)
        this.items = this.items.filter(i => Number(i.id) !== Number(id))
      } finally {
        this.actionLoading = false
      }
    }
  }
})