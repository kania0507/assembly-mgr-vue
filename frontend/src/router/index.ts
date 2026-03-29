import { createRouter, createWebHistory } from 'vue-router'

const routes = [
    {
    path: '/workstations',
    component: () => import('../views/WorkstationsView.vue')
  }
 ]


/*
const routes = [
  {
    path: '/',
    redirect: '/dashboard'
  },
  {
    path: '/dashboard',
    component: () => import('../views/DashboardView.vue')
  },
  {
    path: '/workstations',
    component: () => import('../views/WorkstationsView.vue')
  },
  {
    path: '/assembly-lines',
    component: () => import('../views/AssemblyLinesView.vue')
  },
  {
    path: '/allocations',
    component: () => import('../views/AllocationsView.vue')
  }
]
*/
const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router