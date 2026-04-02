import { defineStore } from 'pinia'
import * as api from '../api/auth'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null,
    initialized: false,
    loading: false
  }),

  actions: {
    async login(payload: { email: string; password: string }) {
      await api.login(payload)
      await this.fetchUser()
    },

    async fetchUser() {
      if (this.initialized) return
      try {
        this.user = await api.getMe()
      } catch {
        this.user = null
        throw new Error('Not authenticated')
      }
    },

    async logout() {
      try {
        await api.logout()
      } finally {
        this.user = null
        window.location.href = '/login'
      }
    }
  },
  getters: {
    isAdmin: (state) => state.user?.role === 'ADMIN'
  }
})