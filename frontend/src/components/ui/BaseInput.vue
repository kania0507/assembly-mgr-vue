<template>
  <input
    :value="modelValue"
    @input="onInput"
    class="input"
  />
</template>

<script setup lang="ts">
const props = defineProps<{
  modelValue: string
}>()

const emit = defineEmits(['update:modelValue'])

const onInput = (e: Event) => {
  const target = e.target as HTMLInputElement
  emit('update:modelValue', target.value)
}
</script>

<style scoped>
.input {
  padding: 0.5rem;
  border: 1px solid #ccc;
}
</style>