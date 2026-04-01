<script setup lang="ts">
import { onMounted } from 'vue'
import { useProductsStore } from '../stores/products'
import { useToast } from 'vue-toastification'
import { useAuthStore } from '../stores/auth'

const auth = useAuthStore()

const store = useProductsStore()
const toast = useToast()

const load = async () => {
  try {
    await store.fetchAll()
  } catch (e: any) {
    toast.error(e?.response?.data?.error || 'Fetch failed')
  }
}

const createProduct = async () => {
  try {
    await store.create({ name: 'Test' })
    toast.success('Created')
  } catch (e: any) {
    toast.error(e?.response?.data?.error || 'Create failed')
  }
}

onMounted(load)
</script>

<template>
  <div>
    <button v-if="auth.isAdmin" @click="createProduct">Add</button>

    <div v-if="store.loading">Loading...</div>

    <ul v-else>
      <li v-for="p in store.items" :key="p.id">
        {{ p.name }}
      </li>
    </ul>
  </div>
</template>