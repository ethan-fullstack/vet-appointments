<template>
  <AppLayout>
    <div class="flex justify-between items-center mb-6">
      <h2 class="text-2xl font-bold">Today's Appointments</h2>
      <button class="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition">
        + New Appointment
      </button>
    </div>

    <div v-if="appointments.length > 0" class="space-y-4">
      <div
        v-for="appointment in appointments"
        :key="appointment.id"
        class="p-4 border border-gray-200 rounded-lg shadow-sm bg-white"
      >
        <div class="flex justify-between items-center">
          <div>
            <h3 class="text-lg font-semibold">{{ appointment.animal }}</h3>
            <p class="text-sm text-gray-600">{{ appointment.reason }}</p>
            <p class="text-sm text-gray-500">{{ appointment.date }} at {{ appointment.time }}</p>
          </div>
          <div class="text-right text-sm text-gray-700">
            <p class="font-medium">Vet:</p>
            <p>{{ appointment.vet }}</p>
          </div>
        </div>
      </div>
    </div>

    <p v-else class="text-gray-500">No appointments for today.</p>
  </AppLayout>
</template>

<script setup lang="ts">
import AppLayout from '@/components/ui/AppLayout.vue'
import { useAppointments } from '../composables/useAppointments'

const { appointments } = useAppointments()
</script>
