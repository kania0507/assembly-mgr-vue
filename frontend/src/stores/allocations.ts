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
      this.loading = true

      try {
        const res = await api.getAllocations({
          page: this.page,
          limit: this.limit,
          sort: this.sort,
          productId: this.productId || undefined,
          assemblyLineId: this.assemblyLineId || undefined
        })

        this.items = res.data
        this.total = res.total
      } finally {
        this.loading = false
      }
    },

    async create(payload: any) {
      const toast = useToast()
      this.actionLoading = true

      try {
        const created = await api.createAllocation(payload)
        this.items.unshift(created)
        toast.success('Allocation created')
      } finally {
        this.actionLoading = false
      }
    },

    async remove(id: string) {
      const toast = useToast()
      this.actionLoading = true

      try {
        await api.deleteAllocation(id)
        this.items = this.items.filter(i => i.id !== id)
        toast.success('Deleted')
      } finally {
        this.actionLoading = false
      }
    },

    setPage(page: number) {
      this.page = page
      this.fetchAll()
    },

    setSort(sort: 'asc' | 'desc') {
      this.sort = sort
      this.fetchAll()
    },

    setFilters(filters: {
      productId?: string
      assemblyLineId?: string
    }) {
      this.productId = filters.productId || ''
      this.assemblyLineId = filters.assemblyLineId || ''
      this.page = 1
      this.fetchAll()
    }
  }
})