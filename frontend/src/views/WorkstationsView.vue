<template>
  <div>
    <h1>Workstations</h1>

    <!-- CREATE -->
    <form @submit.prevent="create">
      <BaseInput v-model="name" placeholder="Name" />
      <BaseInput v-model="shortName" placeholder="Short name" />

      <BaseButton>Create</BaseButton>
    </form>

    <!-- LIST -->
    <ul class="list">
      <li v-for="w in store.items" :key="w.id">
        <template v-if="editing?.id === w.id">
          <BaseInput v-model="editing.name" />
          <BaseInput v-model="editing.shortName" />

          <BaseButton @click="update">Save</BaseButton>
          <BaseButton @click="cancelEdit">Cancel</BaseButton>
        </template>

        <template v-else>
          {{ w.name }} ({{ w.shortName }})

          <BaseButton @click="edit(w)">Edit</BaseButton>

          <BaseButton variant="danger" @click="remove(w.id)">
            Delete
          </BaseButton>
        </template>
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useWorkstationsStore } from '../stores/workstations'
import BaseInput from '../components/ui/BaseInput.vue'
import BaseButton from '../components/ui/BaseButton.vue'

const store = useWorkstationsStore()

const name = ref('')
const shortName = ref('')

const editing = ref<any | null>(null)

onMounted(() => {
  store.fetchAll()
})

const create = async () => {
  await store.create({
    name: name.value,
    shortName: shortName.value
  })

  name.value = ''
  shortName.value = ''
}

const edit = (w: any) => {
  editing.value = { ...w }
}

const cancelEdit = () => {
  editing.value = null
}

const update = async () => {
  await store.update(editing.value.id, editing.value)
  editing.value = null
}

const remove = (id: number) => {
  store.remove(id)
}
</script>

<style scoped>
.list {
  list-style: none;
  padding: 0;
}
</style>