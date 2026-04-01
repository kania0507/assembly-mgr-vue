<template>
  <form @submit.prevent="submit">
    <BaseInput v-model="form.name" placeholder="Name" />
    <BaseInput v-model="form.shortName" placeholder="Short name" />

    <BaseButton :loading="loading">
      Save
    </BaseButton>
  </form>
</template>

<script setup lang="ts">
import { reactive, watch } from 'vue'
import BaseInput from './ui/BaseInput.vue'
import BaseButton from './ui/BaseButton.vue'

const props = defineProps({
  modelValue: Object,
  loading: Boolean
})

const emit = defineEmits(['submit'])

const form = reactive({
  name: '',
  shortName: ''
})

watch(() => props.modelValue, (val) => {
  if (val) {
    form.name = val.name || ''
    form.shortName = val.shortName || ''
  } else {
    form.name = ''
    form.shortName = ''
  }
}, { immediate: true })

const submit = () => {
  emit('submit', { ...form })
}
</script>