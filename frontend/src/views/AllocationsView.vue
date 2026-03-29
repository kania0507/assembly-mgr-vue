<template>
  <div class="page">
    <h1>Allocations</h1>

    <!-- FILTERS -->
    <div class="filters">
      <BaseInput v-model="productId" placeholder="Product ID" />
      <BaseInput v-model="assemblyLineId" placeholder="Assembly Line ID" />

      <BaseButton @click="applyFilters">
        Apply Filters
      </BaseButton>
    </div>

    <!-- SORT -->
    <div class="sort">
      <BaseButton @click="toggleSort">
        Sort: {{ store.sort }}
      </BaseButton>
    </div>

    <!-- LIST -->
    <BaseSpinner v-if="store.loading" />

    <ul v-if="!store.loading">
      <li v-for="a in store.items" :key="a.id" class="item">
        <span>
          {{ a.workstationId }} → {{ a.assemblyLineId }}
        </span>

        <BaseButton
          variant="danger"
          :loading="store.actionLoading"
          @click="remove(a.id)"
        >
          Delete
        </BaseButton>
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

import BaseButton from '../components/ui/BaseButton.vue'
import BaseInput from '../components/ui/BaseInput.vue'
import BaseSpinner from '../components/ui/BaseSpinner.vue'

const store = useAllocationsStore()

const productId = ref('')
const assemblyLineId = ref('')

onMounted(() => {
  store.fetchAll()
})

const applyFilters = () => {
  store.setFilters({
    productId: productId.value,
    assemblyLineId: assemblyLineId.value
  })
}

const toggleSort = () => {
  store.setSort(store.sort === 'asc' ? 'desc' : 'asc')
}

const next = () => {
  store.setPage(store.page + 1)
}

const prev = () => {
  if (store.page > 1) {
    store.setPage(store.page - 1)
  }
}

const remove = async (id: string) => {
  await store.remove(id)
}
</script>

<style scoped>
.page {
  max-width: 900px;
}

.filters {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 1rem;
}

.item {
  display: flex;
  justify-content: space-between;
  margin-bottom: 0.5rem;
}

.pagination {
  margin-top: 1rem;
  display: flex;
  gap: 1rem;
}
</style>