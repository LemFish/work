import { createRouter, createWebHistory } from 'vue-router'

import publicRoutes from './routes.public'
import userRoutes from './routes.user'
import guardianRoutes from './routes.guardian'
import courierRoutes from './routes.courier'
import adminRoutes from './routes.admin'

import { setupGuards } from './guards'

const routes = [
  ...publicRoutes,
  ...userRoutes,
  ...guardianRoutes,
  ...courierRoutes,
  ...adminRoutes,
  { path: '/403', component: () => import('../pages/common/Forbidden.vue') },
  { path: '/:pathMatch(.*)*', component: () => import('../pages/common/NotFound.vue') },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior: () => ({ top: 0 })
})

setupGuards(router)

export default router