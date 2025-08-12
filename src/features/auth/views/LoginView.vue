<template>
  <div
    class="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 to-white px-4"
  >
    <div class="w-full max-w-md bg-white p-8 rounded-xl shadow-md space-y-6">
      <h1 class="text-2xl font-bold text-center text-gray-800">Vet App Login</h1>

      <BaseInput v-model="username" placeholder="Username" />
      <BaseInput v-model="password" placeholder="Password" type="password" />
      <BaseButton @click="handleLogin">Login</BaseButton>

      <p v-if="error" class="text-red-600 text-sm text-center">{{ error }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useAuth } from '../composables/useAuth'
import BaseInput from '@/components/base/BaseInput.vue'
import BaseButton from '@/components/base/BaseButton.vue'

const username = ref('')
const password = ref('')
const error = ref('')

const { login } = useAuth()

function handleLogin() {
  const success = login(username.value, password.value)
  if (!success) {
    error.value = 'Invalid credentials'
  }
}
</script>
