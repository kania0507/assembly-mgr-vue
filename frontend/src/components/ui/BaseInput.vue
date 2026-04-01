<script setup lang="ts">
const props = defineProps<{
  modelValue: string
  type?: string
}>()

const emit = defineEmits(['update:modelValue'])

const onInput = (e: Event) => {
  const target = e.target as HTMLInputElement
  emit('update:modelValue', target.value)
}
</script>

<template>
  <input
    :type="type || 'text'"
    :value="modelValue"
    @input="onInput"
    class="input"
  />
</template>