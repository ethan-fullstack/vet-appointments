import { ref, computed } from 'vue'

export interface Animal {
  id: number
  name: string
  species: string
  farm: string
}

const STORAGE_KEY = 'animals'

export function useAnimals() {
  const animals = ref<Animal[]>(loadAnimals())

  function loadAnimals(): Animal[] {
    const data = localStorage.getItem(STORAGE_KEY)
    return data ? JSON.parse(data) : []
  }

  function saveAnimals() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(animals.value))
  }

  function addAnimal(animal: Omit<Animal, 'id'>) {
    const newAnimal: Animal = {
      id: Date.now(),
      ...animal,
    }
    animals.value.push(newAnimal)
    saveAnimals()
  }

  function updateAnimal(updated: Animal) {
    const index = animals.value.findIndex((a) => a.id === updated.id)
    if (index !== -1) {
      animals.value[index] = updated
      saveAnimals()
    }
  }

  function deleteAnimal(id: number) {
    animals.value = animals.value.filter((a) => a.id !== id)
    saveAnimals()
  }

  const getAnimalById = (id: number) => computed(() => animals.value.find((a) => a.id === id))

  return {
    animals,
    addAnimal,
    updateAnimal,
    deleteAnimal,
    getAnimalById,
  }
}
