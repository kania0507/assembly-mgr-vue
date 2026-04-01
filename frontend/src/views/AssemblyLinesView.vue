<template>
  <div class="page">
    <h1>Assembly Lines</h1>

    <!-- CREATE -->
    <div class="section">
      <h2>Create</h2>

      <AssemblyLineForm
        :products="productsStore.items"
        @submit="create"
      />
    </div>

    <!-- LIST -->
    <ul class="list">
      <li v-for="a in store.items" :key="a.id">
        <template v-if="editing?.id === a.id">
          <AssemblyLineForm
            :modelValue="editing"
            :products="productsStore.items"
            @submit="update"
          />

          <BaseButton @click="cancelEdit">Cancel</BaseButton>
        </template>

        <template v-else>
          {{ a.name }} ({{ a.product?.name }})

          <BaseButton @click="edit(a)">Edit</BaseButton>

          <BaseButton variant="danger" @click="remove(a.id)">
            Delete
          </BaseButton>
        </template>
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useAssemblyLinesStore } from '../stores/assemblyLines'
import { useProductsStore } from '../stores/products'

import AssemblyLineForm from '../components/AssemblyLineForm.vue'
import BaseButton from '../components/ui/BaseButton.vue'

const store = useAssemblyLinesStore()
const productsStore = useProductsStore()

const editing = ref<any | null>(null)

onMounted(() => {
  store.fetchAll()
  productsStore.fetchAll()
})

const create = async (data: any) => {
  await store.create(data)
}

const edit = (item: any) => {
  editing.value = { ...item }
}

const cancelEdit = () => {
  editing.value = null
}

const update = async (data: any) => {
  await store.update(editing.value.id, data)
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

.list li {
  margin-bottom: 10px;
}
</style>