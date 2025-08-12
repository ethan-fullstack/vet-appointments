<template>
  <AppLayout>
    <h2 class="text-2xl font-bold mb-4">
      {{ isEditing ? 'Edit Animal' : 'Add Animal' }}
    </h2>

    <form @submit.prevent="handleSubmit" class="space-y-4 max-w-md">
      <BaseInput v-model="name" placeholder="Name" />
      <BaseInput v-model="species" placeholder="Species" />
      <BaseInput v-model="farm" placeholder="Farm" />
      <BaseButton type="submit">
        {{ isEditing ? 'Update' : 'Create' }}
      </BaseButton>
    </form>
  </AppLayout>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAnimals } from '../composables/useAnimals'
import BaseInput from '@/components/base/BaseInput.vue'
import BaseButton from '@/components/base/BaseButton.vue'
import AppLayout from '@/components/ui/AppLayout.vue'

const route = useRoute()
const router = useRouter()
const { animals, addAnimal, updateAnimal, getAnimalById } = useAnimals()

const isEditing = route.params.id !== undefined
const id = Number(route.params.id)

const name = ref('')
const species = ref('')
const farm = ref('')

onMounted(() => {
  if (isEditing) {
    const animal = getAnimalById(id).value
    if (animal) {
      name.value = animal.name
      species.value = animal.species
      farm.value = animal.farm
    }
  }
})

function handleSubmit() {
  if (isEditing) {
    updateAnimal({ id, name: name.value, species: species.value, farm: farm.value })
  } else {
    addAnimal({ name: name.value, species: species.value, farm: farm.value })
  }
  router.push('/animals')
}
</script>
