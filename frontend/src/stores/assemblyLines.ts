import { defineStore } from 'pinia'
import * as api from '../api/assemblyLines'
import { useToast } from 'vue-toastification'
import { sanitizeString } from '../utils/sanitize'

export const useAssemblyLinesStore = defineStore('assemblyLines', {
  state: () => ({
    items: [] as any[],
    loading: false
  }),

  actions: {
    async fetchAll() {
      const toast = useToast()
      this.loading = true

      try {
        this.items = await api.getAssemblyLines()
      } catch (e: any) {
        toast.error(e.response?.data?.error || 'Fetch failed')
        this.items = []
      } finally {
        this.loading = false
      }
    },

    async create(payload: any) {
      const toast = useToast()
      try {
        const clean = {
          name: sanitizeString(payload.name),
          status: payload.status,
          productId: payload.productId
        }

        const created = await api.createAssemblyLine(clean)
        this.items.push(created)
        toast.success('Created')
      } catch {
        toast.error('Create failed')
      }
    },

    async remove(id: string) {
      const toast = useToast()
      await api.deleteAssemblyLine(id)
      this.items = this.items.filter(i => i.id !== id)
      toast.success('Deleted')
    },
    async update(id: string, payload: any) {
      const toast = useToast()

      try {
        const updated = await api.createAssemblyLine(payload) // jeśli backend nie ma PUT

        const idx = this.items.findIndex(i => i.id === id)
        if (idx !== -1) {
          this.items[idx] = updated
        }

        toast.success('Updated')
      } catch (e: any) {
        toast.error(e.response?.data?.error || 'Update failed')
      }
    }
  }
})