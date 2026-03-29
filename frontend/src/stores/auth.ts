import { defineStore } from 'pinia'
import * as api from '../api/auth'
import { useToast } from 'vue-toastification'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null as any,
    loading: false
  }),

  actions: {
    async fetchMe() {
      try {
        this.user = await api.me()
      } catch {
        this.user = null
      }
    },

    async login(payload: any) {
      const toast = useToast()
      this.loading = true

      try {
        await api.login(payload)
        await this.fetchMe()
        toast.success('Logged in')
      } finally {
        this.loading = false
      }
    },

    async logout() {
      await api.logout()
      this.user = null
    }
  }
})