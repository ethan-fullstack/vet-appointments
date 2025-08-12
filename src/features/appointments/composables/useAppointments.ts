export interface Appointment {
  id: number
  animal: string
  vet: string
  date: string // ISO format
  time: string // HH:mm
  reason: string
}

export function useAppointments() {
  const appointments: Appointment[] = [
    {
      id: 1,
      animal: 'Lola',
      vet: 'Dr. Ramírez',
      date: new Date().toISOString().split('T')[0],
      time: '10:00',
      reason: 'Vaccination',
    },
    {
      id: 2,
      animal: 'Bruno',
      vet: 'Dra. Pérez',
      date: new Date().toISOString().split('T')[0],
      time: '14:00',
      reason: 'Limpieza dental',
    },
  ]

  return {
    appointments,
  }
}
