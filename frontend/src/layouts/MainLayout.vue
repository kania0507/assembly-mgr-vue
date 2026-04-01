<template>
  <div class="layout">
    <aside class="sidebar">
      <router-link to="/workstations">Workstations</router-link>
      <router-link to="/assembly-lines">Assembly Lines</router-link>
      <router-link to="/allocations">Allocations</router-link>
      <router-link to="/products">Products</router-link>
    </aside>

    <main class="content">
      <NavBar />
      <router-view />
    </main>
  </div>
</template>

<script setup lang="ts">
import NavBar from '../components/Navbar.vue'
</script>

<style scoped>
.layout {
  display: flex;
}

.sidebar {
  width: 200px;
  background: #111;
  color: white;
  padding: 1rem;
}

.content {
  flex: 1;
  padding: 1rem;
}
</style>