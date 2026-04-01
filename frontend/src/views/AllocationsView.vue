<template>
  <div class="page">
    <h1>Allocations</h1>

    <!-- CREATE -->
    <div class="section">
      <h2>Add Allocation</h2>

      <select v-model.number="form.assemblyLineId">
        <option disabled value="">Select line</option>
        <option v-for="l in lines" :key="l.id" :value="l.id">
          {{ l.name }}
        </option>
      </select>

      <select v-model.number="form.workstationId">
        <option disabled value="">Select workstation</option>
        <option v-for="w in workstations" :key="w.id" :value="w.id">
          {{ w.name }}
        </option>
      </select>

      <BaseButton @click="create" :loading="store.actionLoading" :disabled="store.actionLoading">
        Add
      </BaseButton>
    </div>

    <!-- LIST -->
    <div v-if="store.loading">
      <BaseSpinner />
    </div>
    <ul class="list" v-else>
      <li v-for="a in store.items" :key="a.id">
        <div v-if="editingId !== a.id">
          {{ a.assemblyLine?.name || '-' }} →
          {{ a.workstation?.name || '-' }}

          <BaseButton @click="startEdit(a)">Edit</BaseButton>

          <BaseButton variant="danger" @click="remove(a.id)">
            Delete
          </BaseButton>
        </div>

        <div v-else>
          <select v-model="editForm.assemblyLineId">
            <option v-for="l in lines" :key="l.id" :value="l.id">
              {{ l.name }}
            </option>
          </select>

          <select v-model="editForm.workstationId">
            <option v-for="w in workstations" :key="w.id" :value="w.id">
              {{ w.name }}
            </option>
          </select>

          <BaseButton @click="saveEdit(a.id)">Save</BaseButton>
          <BaseButton @click="cancelEdit">Cancel</BaseButton>
        </div>
      </li>
    </ul>

    <!-- PAGINATION -->
    <div class="pagination">
      <BaseButton @click="prev" :disabled="store.page === 1">
        Prev
      </BaseButton>

      <span>Page {{ store.page }}</span>

      <BaseButton @click="next">
        Next
      </BaseButton>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useAllocationsStore } from '../stores/allocations'
import { useAssemblyLinesStore } from '../stores/assemblyLines'
import { useWorkstationsStore } from '../stores/workstations'
import BaseButton from '../components/ui/BaseButton.vue'
import BaseSpinner from '../components/ui/BaseSpinner.vue'

const store = useAllocationsStore()
const linesStore = useAssemblyLinesStore()
const wsStore = useWorkstationsStore()

const lines = ref<any[]>([])
const workstations = ref<any[]>([])

const form = ref({
  assemblyLineId: null as number | null,
  workstationId: null as number | null
})

const editingId = ref<number | null>(null)

const editForm = ref({
  assemblyLineId: null as number | null,
  workstationId: null as number | null
})

onMounted(async () => {
  await store.fetchAll()
  await linesStore.fetchAll()
  await wsStore.fetchAll()

  lines.value = linesStore.items
  workstations.value = wsStore.items
})

const create = async () => {
  await store.create(form.value)

  // reset form
  form.value.assemblyLineId = ''
  form.value.workstationId = ''
}

const remove = (id: number) => store.remove(id)

const startEdit = (a: any) => {
  editingId.value = a.id

  editForm.value = {
    assemblyLineId: a.assemblyLineId,
    workstationId: a.workstationId
  }
}

const saveEdit = async (id: number) => {
  try {
    await store.update(id, editForm.value)
    editingId.value = null
  } catch {}
}

const cancelEdit = () => {
  editingId.value = null
}

const next = () => {
  store.page++
  store.fetchAll()
}

const prev = () => {
  store.page--
  store.fetchAll()
}
</script>

<style scoped>
.list {
  list-style: none;
  padding: 0;
}

.section {
  margin-bottom: 20px;
}
</style>