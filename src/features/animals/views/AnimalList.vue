<template>
  <AppLayout>
    <div class="flex justify-between items-center mb-6">
      <h2 class="text-2xl font-bold">Animals</h2>
      <router-link
        to="/animals/new"
        class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
      >
        + Add Animal
      </router-link>
    </div>

    <div v-if="animals.length" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      <div
        v-for="animal in animals"
        :key="animal.id"
        class="p-4 border border-gray-200 rounded-xl bg-white shadow-sm hover:shadow-md transition"
      >
        <div class="flex justify-between items-center mb-2">
          <h3 class="text-lg font-semibold text-gray-800">
            {{ animal.name }}
          </h3>
          <div class="flex items-center space-x-2">
            <router-link
              :to="`/animals/edit/${animal.id}`"
              class="text-blue-600 hover:text-blue-800"
            >
              <Pencil class="w-5 h-5" />
            </router-link>
            <button @click="deleteAnimal(animal.id)" class="text-red-600 hover:text-red-800">
              <Trash2 class="w-5 h-5" />
            </button>
          </div>
        </div>
        <p class="text-sm text-gray-600">
          <span class="font-medium">Species:</span> {{ animal.species }}
        </p>
        <p class="text-sm text-gray-600">
          <span class="font-medium">Farm:</span> {{ animal.farm }}
        </p>
      </div>
    </div>

    <p v-else class="text-gray-500">No animals registered.</p>
  </AppLayout>
</template>

<script setup lang="ts">
import AppLayout from '@/components/ui/AppLayout.vue'
import { useAnimals } from '../composables/useAnimals'
import { Pencil, Trash2 } from 'lucide-vue'

const { animals, deleteAnimal } = useAnimals()
</script>
