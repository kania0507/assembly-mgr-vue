import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const routes = [
  { path: '/login', component: () => import('../views/LoginView.vue') },

  { path: '/', redirect: '/dashboard' },

  // { path: '/dashboard', component: () => import('../views/DashboardView.vue'), meta: { auth: true } },
  { path: '/workstations', component: () => import('../views/WorkstationsView.vue'), meta: { auth: true } },
  // { path: '/assembly-lines', component: () => import('../views/AssemblyLinesView.vue'), meta: { auth: true } },
  { path: '/allocations', component: () => import('../views/AllocationsView.vue'), meta: { auth: true } }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach(async (to) => {
  const auth = useAuthStore()

  if (!auth.user) {
    await auth.fetchMe()
  }

  if (to.meta.auth && !auth.user) {
    return '/login'
  }
})

export default router