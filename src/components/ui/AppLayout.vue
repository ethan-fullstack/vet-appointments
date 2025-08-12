<template>
  <div class="min-h-screen bg-gray-50 text-gray-800">
    <Navbar />
    <main class="p-6">
      <slot />
    </main>
  </div>
</template>

<script setup lang="ts">
import Navbar from './Navbar.vue'
</script>
