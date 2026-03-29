<template>
  <div>
    <h1>Login</h1>

    <form @submit.prevent="submit">
      <BaseInput v-model="email" />
      <BaseInput v-model="password" />

      <BaseButton :loading="store.loading">
        Login
      </BaseButton>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useAuthStore } from '../stores/auth'
import BaseInput from '../components/ui/BaseInput.vue'
import BaseButton from '../components/ui/BaseButton.vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const store = useAuthStore()

const email = ref('')
const password = ref('')



const submit = async () => {
  await store.login({
    email: email.value,
    password: password.value
  })

  router.push('/workstations')
}
</script>