import { defineStore } from 'pinia'
import * as api from '../api/workstations'
import { useToast } from 'vue-toastification'

export const useWorkstationsStore = defineStore('workstations', {
  state: () => ({
    items: [] as any[],
    loading: false,
    actionLoading: false,
    error: null as string | null
  }),

  actions: {
    async fetchAll() {
      this.loading = true
      try {
        this.items = await api.getWorkstations()
      } finally {
        this.loading = false
      }
    },

    async create(payload: any) {
      const toast = useToast()
      this.actionLoading = true

      try {
        const created = await api.createWorkstation(payload)
        this.items.push(created)
        toast.success('Workstation created')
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
      } finally {
        this.actionLoading = false
      }
    }
  }
})