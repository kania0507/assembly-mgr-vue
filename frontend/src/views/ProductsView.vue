<template>
  <div>
    <h1>Products</h1>
    
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useProductsStore } from '../stores/products'
import BaseButton from '../components/ui/BaseButton.vue'

const store = useProductsStore()

onMounted(() => {
  store.fetchAll()
})

</script>