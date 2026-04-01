<template>
  <form @submit.prevent="submit">
    <BaseInput v-model="form.name" placeholder="Name" />

    <BaseInput v-model.number="form.status" placeholder="Status" />

    <select v-model.number="form.productId">
      <option disabled value="">Select product</option>
      <option v-for="p in products" :key="p.id" :value="p.id">
        {{ p.name }}
      </option>
    </select>

    <BaseButton type="submit">
      Save
    </BaseButton>
  </form>
</template>

<script setup lang="ts">
import { reactive, watch } from 'vue'
import BaseInput from './ui/BaseInput.vue'
import BaseButton from './ui/BaseButton.vue' // 🔥 BRAKOWAŁO TEGO

const props = defineProps({
  modelValue: Object,
  products: Array
})

const emit = defineEmits(['submit'])

const form = reactive({
  name: '',
  status: 1,
  productId: ''
})

watch(
  () => props.modelValue,
  (val) => {
    if (val) {
      form.name = val.name
      form.status = val.status
      form.productId = val.productId
    } else {
      form.name = ''
      form.status = 1
      form.productId = ''
    }
  },
  { immediate: true }
)

const submit = () => {
  emit('submit', { ...form })
}
</script>