import { defineStore } from 'pinia'
import * as api from '../api/allocations'
import { useToast } from 'vue-toastification'

export const useAllocationsStore = defineStore('allocations', {
  state: () => ({
    items: [] as any[],
    loading: false,
    actionLoading: false,

    page: 1,
    limit: 10,
    total: 0,

    sort: 'asc' as 'asc' | 'desc',
    productId: '',
    assemblyLineId: ''
  }),

  actions: {
    async fetchAll() {
      const toast = useToast()
      this.loading = true

        try {
          const res = await api.getAllocations({
            page: this.page,
            limit: this.limit,
            sort: this.sort,
            productId: this.productId || undefined,
            assemblyLineId: this.assemblyLineId || undefined
          })


        this.items = Array.isArray(res) ? res : res.data || []
        this.total = res.total || this.items.length
        } catch (e: any) {
      toast.error(e.response?.data?.error || 'Fetch failed')
      this.items = [] 
    } finally {
      this.loading = false
    }
    },



    async create(payload: any) {
      const toast = useToast()
      this.actionLoading = true

      try {
        const created = await api.createAllocation(payload)

        await this.fetchAll()

        toast.success('Allocation created')

        return created // 👈 dodaj
      } catch (err: any) {
        toast.error(err.response?.data?.error || 'Create failed')
        throw err // 👈 KLUCZOWE
      } finally {
        this.actionLoading = false
      }
    },

    async update(id: number, payload: any) {
      const toast = useToast()
      this.actionLoading = true

      try {
        await api.updateAllocation(id, payload)

        await this.fetchAll() // kluczowe

        toast.success('Updated')
      } catch (err: any) {
        toast.error(err.response?.data?.error || 'Update failed')
      } finally {
        this.actionLoading = false
      }
    },

    async remove(id: number) {
      const toast = useToast()
      this.actionLoading = true

      try {
        await api.deleteAllocation(id)

        this.items = this.items.filter(i => i.id !== id)

        toast.success('Deleted')
      } catch (err: any) {
        toast.error(err.response?.data?.error || 'Delete failed')
        return
      } finally {
        this.actionLoading = false
      }
    }
  }
})