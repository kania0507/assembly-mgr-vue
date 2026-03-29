<template>
  <button
    :disabled="disabled || loading"
    :class="['btn', variant]"
  >
    <span v-if="loading">...</span>
    <span v-else>
      <slot />
    </span>
  </button>
</template>

<script setup lang="ts">
defineProps<{
  loading?: boolean
  disabled?: boolean
  variant?: 'primary' | 'danger'
}>()
</script>

<style scoped>
.btn {
  padding: 0.5rem 1rem;
  border: none;
  cursor: pointer;
}

.primary {
  background: #333;
  color: white;
}

.danger {
  background: #c0392b;
  color: white;
}
</style>