<template>
  <router-view />
</template>

<script setup lang="ts">
import { onMounted, onBeforeUnmount } from 'vue'
import { useToast } from 'vue-toastification'
import MainLayout from './layouts/MainLayout.vue'
import NavBar from './components/NavBar.vue'

const toast = useToast()

const handler = (e: any) => {
  toast.error(e.detail)
}

onMounted(() => {
  window.addEventListener('api-error', handler)
})

onBeforeUnmount(() => {
  window.removeEventListener('api-error', handler)
})
</script>

