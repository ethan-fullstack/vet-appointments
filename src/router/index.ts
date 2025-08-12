import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'Login',
    component: () => import('@/features/auth/views/LoginView.vue'),
  },
  {
    path: '/dashboard',
    name: 'Dashboard',
    component: () => import('@/features/appointments/views/AppointmentPanel.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/animals',
    name: 'AnimalList',
    component: () => import('@/features/animals/views/AnimalList.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/animals/new',
    name: 'AnimalCreate',
    component: () => import('@/features/animals/views/AnimalForm.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/animals/edit/:id',
    name: 'AnimalEdit',
    component: () => import('@/features/animals/views/AnimalForm.vue'),
    meta: { requiresAuth: true },
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

router.beforeEach((to, from, next) => {
  const isAuthenticated = !!localStorage.getItem('user')
  if (to.meta.requiresAuth && !isAuthenticated) {
    next({ name: 'Login' })
  } else {
    next()
  }
})

export default router
