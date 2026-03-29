<template>
  <MainLayout />
  <NavBar />
  <router-view />
</template>

<script setup lang="ts">
import MainLayout from './layouts/MainLayout.vue'
import NavBar from './components/NavBar.vue'
</script>
