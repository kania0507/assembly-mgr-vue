import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const routes = [
  {
    path: '/login',
    component: () => import('../views/LoginView.vue')
  },

  {
    path: '/',
    component: () => import('../layouts/MainLayout.vue'),
    meta: { auth: true },
    children: [
      { path: '', redirect: '/workstations' },
      { path: 'workstations', component: () => import('../views/WorkstationsView.vue') },
      { path: 'assembly-lines', component: () => import('../views/AssemblyLinesView.vue') },
      { path: 'allocations', component: () => import('../views/AllocationsView.vue') },
      { path: 'products', component: () => import('../views/ProductsView.vue') }
    ]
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