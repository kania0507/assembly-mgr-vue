<template>
  <div>
    <h1>Assembly Lines</h1>

    <WorkstationForm @submit="create" :loading="false" />

    <ul>
      <li v-for="a in store.items" :key="a.id">
        {{ a.name }}

        <BaseButton @click="remove(a.id)" variant="danger">
          Delete
        </BaseButton>
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useAssemblyLinesStore } from '../stores/assemblyLines'
import WorkstationForm from '../components/WorkstationForm.vue'
import BaseButton from '../components/ui/BaseButton.vue'

const store = useAssemblyLinesStore()

onMounted(() => {
  store.fetchAll()
})

const create = (data: any) => store.create(data)
const remove = (id: string) => store.remove(id)
</script>