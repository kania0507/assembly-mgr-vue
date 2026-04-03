<template>
  <div>
    <h1>Products</h1>

    <!-- CREATE -->
    <div v-if="auth.isAdmin">
      <BaseInput v-model="newName" placeholder="Product name" />
      <BaseButton v-if="auth.isAdmin" @click="createProduct">Add</BaseButton>
    </div>

    <div v-if="store.loading">Loading...</div>

    <ul v-else>
      <li v-for="p in store.items" :key="p.id">
        
        <div v-if="editingId !== p.id">
          {{ p.name }}

          <BaseButton v-if="auth.isAdmin" @click="startEdit(p)">Edit</BaseButton>

          <BaseButton v-if="auth.isAdmin" variant="danger" @click="remove(p.id)">Delete</BaseButton>
        </div>

        <div v-else>
          <input v-model="editName" />
          <button @click="saveEdit(p.id)">Save</button>
          <button @click="editingId = null">Cancel</button>
        </div>

      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useProductsStore } from '../stores/products'
import { useToast } from 'vue-toastification'
import { useAuthStore } from '../stores/auth'
import BaseButton from '../components/ui/BaseButton.vue'
import BaseInput from '../components/ui/BaseInput.vue'

const auth = useAuthStore()
const store = useProductsStore()
const toast = useToast()

const editingId = ref<number | null>(null)
const editName = ref('')

const newName = ref('')

const load = async () => {
  try {
    await store.fetchAll()
  } catch (e: any) {
    toast.error(e?.response?.data?.error || 'Fetch failed')
  }
}

const createProduct = async () => {
  if (!newName.value.trim()) {
    return toast.error('Name required')
  }
  try {
    await store.create({ name: newName.value })
    newName.value = ''
    toast.success('Created')
  } catch (e: any) {
    toast.error(e?.response?.data?.error || 'Create failed')
  }
}

const startEdit = (p: any) => {
  editingId.value = p.id
  editName.value = p.name
}

const saveEdit = async (id: number) => {
  try {
    await store.update(id, { name: editName.value })
    editingId.value = null
    toast.success('Updated')
  } catch (e: any) {
    toast.error(e?.response?.data?.error || 'Update failed')
  }
}

const remove = async (id: number) => {
  try {
    await store.remove(id)
    toast.success('Deleted')
  } catch (e: any) {
    toast.error(e?.response?.data?.error || 'Delete failed')
  }
}

onMounted(load)
</script>
