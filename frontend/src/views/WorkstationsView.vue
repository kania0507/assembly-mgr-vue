<template>
  <div class="page">
    <h1>Workstations</h1>

    <!-- CREATE -->
    <div class="section">
      <h2>Add Workstation</h2>

      <WorkstationForm
        :loading="store.actionLoading"
        @submit="handleCreate"
      />
    </div>

    <!-- LIST -->
    <div class="section">
      <h2>List</h2>

      <BaseSpinner v-if="store.loading" />

      <p v-if="!store.loading && store.items.length === 0">
        No data
      </p>

      <ul v-if="!store.loading">
        <li
          v-for="w in store.items"
          :key="w.id"
          class="list-item"
        >
          <span>{{ w.name }}</span>

          <div class="actions">
            <BaseButton @click="edit(w)">
              Edit
            </BaseButton>

            <BaseButton
              variant="danger"
              :loading="store.actionLoading"
              @click="remove(w.id)"
            >
              Delete
            </BaseButton>
          </div>
        </li>
      </ul>
    </div>

    <!-- EDIT -->
    <div v-if="editing" class="section">
      <h2>Edit Workstation</h2>

      <WorkstationForm
        :modelValue="editing"
        :loading="store.actionLoading"
        @submit="handleUpdate"
      />

      <BaseButton @click="cancelEdit">
        Cancel
      </BaseButton>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useWorkstationsStore } from '../stores/workstations'

import WorkstationForm from '../components/WorkstationForm.vue'
import BaseButton from '../components/ui/BaseButton.vue'
import BaseSpinner from '../components/ui/BaseSpinner.vue'

const store = useWorkstationsStore()
const editing = ref<any | null>(null)

onMounted(() => {
  store.fetchAll()
})

const handleCreate = async (data: any) => {
  await store.create(data)
}

const handleUpdate = async (data: any) => {
  if (!editing.value) return

  await store.update(editing.value.id, data)
  editing.value = null
}

const remove = async (id: string) => {
  await store.remove(id)
}

const edit = (item: any) => {
  editing.value = item
}

const cancelEdit = () => {
  editing.value = null
}
</script>

<style scoped>
.page {
  max-width: 800px;
}

.section {
  margin-bottom: 2rem;
}

.list-item {
  display: flex;
  justify-content: space-between;
  margin-bottom: 0.5rem;
}

.actions {
  display: flex;
  gap: 0.5rem;
}
</style>