<template>
  <nav class="nav">
    <router-link to="/workstations">Workstations</router-link>
    <router-link to="/allocations">Allocations</router-link>

    <BaseButton @click="logout" variant="danger">
      Logout
    </BaseButton>
  </nav>
</template>

<script setup lang="ts">
import { useAuthStore } from '../stores/auth'
import { useRouter } from 'vue-router'
import BaseButton from './ui/BaseButton.vue'

const auth = useAuthStore()
const router = useRouter()

const logout = () => {
  auth.logout()
  router.push('/login')
}
</script>

<style scoped>
.nav {
  display: flex;
  gap: 1rem;
  margin-bottom: 1rem;
}
</style>