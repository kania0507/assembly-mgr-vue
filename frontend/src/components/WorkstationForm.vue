<template>
  <form @submit.prevent="handleSubmit">
    <BaseInput v-model="form.name" />

    <BaseButton :loading="loading">
      {{ isEdit ? 'Update' : 'Create' }}
    </BaseButton>
  </form>
</template>

<script setup lang="ts">
import { reactive, watch } from 'vue'
import BaseInput from './ui/BaseInput.vue'
import BaseButton from './ui/BaseButton.vue'

const props = defineProps<{
  modelValue?: any
  loading: boolean
}>()

const emit = defineEmits(['submit'])

const form = reactive({
  name: ''
})

const isEdit = !!props.modelValue

watch(
  () => props.modelValue,
  (val) => {
    if (val) form.name = val.name
  },
  { immediate: true }
)

const handleSubmit = () => {
  emit('submit', { ...form })
}
</script>