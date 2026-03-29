import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const routes = [
  { path: '/login', component: () => import('../views/LoginView.vue') },

  { path: '/', redirect: '/workstations' },

  {
    path: '/workstations',
    component: () => import('../views/WorkstationsView.vue'),
    meta: { auth: true }
  },
  {
    path: '/allocations',
    component: () => import('../views/AllocationsView.vue'),
    meta: { auth: true }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to) => {
  const auth = useAuthStore()

  if (to.meta.auth && !auth.token) {
    return '/login'
  }
})

export default router