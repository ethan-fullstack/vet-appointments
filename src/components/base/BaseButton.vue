<template>
  <button
    class="w-full bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition font-semibold"
    @click="$emit('click')"
  >
    <slot />
  </button>
</template>
