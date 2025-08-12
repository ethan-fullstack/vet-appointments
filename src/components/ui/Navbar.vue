<template>
  <nav class="bg-blue-600 text-white px-6 py-3 flex justify-between items-center">
    <div class="flex space-x-6 items-center">
      <router-link to="/dashboard" class="font-bold text-white hover:underline"
        >Dashboard</router-link
      >
      <router-link to="/animals" class="hover:underline">Animals</router-link>
      <router-link to="/vets" class="hover:underline">Vets</router-link>
    </div>

    <button
      class="bg-white text-blue-600 px-4 py-1 rounded hover:bg-gray-200 transition"
      @click="logout"
    >
      Logout
    </button>
  </nav>
</template>

<script setup lang="ts">
import { useAuth } from '@/features/auth/composables/useAuth'
const { logout } = useAuth()
</script>
