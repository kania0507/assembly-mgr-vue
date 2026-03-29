<template>
  <div>
    <h1>Products</h1>

    <BaseButton @click="load">
      Load
    </BaseButton>

    <BaseSpinner v-if="store.loading" />

    <ul>
      <li v-for="p in store.items" :key="p.id">
        {{ p.name }}
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useProductsStore } from '../stores/products'
import BaseButton from '../components/ui/BaseButton.vue'
import BaseSpinner from '../components/ui/BaseSpinner.vue'

const store = useProductsStore()

const load = () => store.fetchAll()

onMounted(load)
</script>