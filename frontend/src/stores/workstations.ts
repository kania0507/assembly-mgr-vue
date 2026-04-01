import { defineStore } from 'pinia'
import * as api from '../api/workstations'
import { useToast } from 'vue-toastification'
import { sanitizeString } from '../utils/sanitize'

export const useWorkstationsStore = defineStore('workstations', {
  state: () => ({
    items: [] as any[],
    loading: false,
    actionLoading: false,
    error: null as string | null
  }),

  actions: {
    async fetchAll() {
	const toast = useToast()
      this.loading = true
      try {
        this.items = await api.getWorkstations()
      } catch (a: any) {
	toast.error(e.response?.data?.error || 'Fetch failed')
	this.items = []
      } finally {
        this.loading = false
      }
    },

    async create(payload: { name: string; shortName: string }) {
      const toast = useToast()
      this.actionLoading = true

      try {
        const clean = {
          name: sanitizeString(payload.name),
          shortName: sanitizeString(payload.shortName)
        }
        const created = await api.createWorkstation(clean)
        this.items.push(created)
        toast.success('Created')
      } catch (e: any) {
        toast.error(e.response?.data?.error || 'Create failed')
      } finally {
        this.actionLoading = false
      }
    },

    async update(id: string, payload: any) {
      const toast = useToast()
      this.actionLoading = true

      try {
        const updated = await api.updateWorkstation(id, payload)
        const index = this.items.findIndex(i => i.id === id)

        if (index !== -1) {
          this.items[index] = updated
        }

        toast.success('Updated')
      } finally {
        this.actionLoading = false
      }
    },

    async remove(id: string) {
      const toast = useToast()
      this.actionLoading = true

      try {
        await api.deleteWorkstation(id)
        this.items = this.items.filter(i => i.id !== id)
        toast.success('Deleted')
      } catch (err: any) {
        toast.error(err.response?.data?.error || 'Cannot delete')
      } finally {
        this.actionLoading = false
      }
    }
  }
})