import { defineStore } from 'pinia'
import * as api from '../api/auth'
import { useToast } from 'vue-toastification'
import { setToken } from '../api/client'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null as any,
    token: null as string | null,
    loading: false
  }),

  actions: {
    async login(payload: { email: string; password: string }) {
      const toast = useToast()
      this.loading = true

      try {
        const res = await api.login(payload)

        this.token = res.token
        setToken(res.token)

        // minimal user (z tokena nie dekodujemy na razie)
        this.user = { email: payload.email }

        toast.success('Logged in')
      } finally {
        this.loading = false
      }
    },

    logout() {
      this.user = null
      this.token = null
      setToken(null)
    }
  }
})