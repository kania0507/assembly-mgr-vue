import { defineStore } from 'pinia'
import * as api from '../api/assemblyLines'
import { useToast } from 'vue-toastification'

export const useAssemblyLinesStore = defineStore('assemblyLines', {
  state: () => ({
    items: [] as any[],
    loading: false
  }),

  actions: {
    async fetchAll() {
      this.loading = true
      this.items = await api.getAssemblyLines()
      this.loading = false
    },

    async create(payload: any) {
      const toast = useToast()
      const created = await api.createAssemblyLine(payload)
      this.items.push(created)
      toast.success('Created')
    },

    async remove(id: string) {
      const toast = useToast()
      await api.deleteAssemblyLine(id)
      this.items = this.items.filter(i => i.id !== id)
      toast.success('Deleted')
    }
  }
})