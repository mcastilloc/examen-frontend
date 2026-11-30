import { createRouter, createWebHistory } from 'vue-router'

import CalificacionesView from '../views/CalificacionesView.vue'
import RegistroView from '../views/RegistroView.vue'

const routes = [
  {
    path: '/',
    name: 'calificaciones',
    component: CalificacionesView
  },
  {
    path: '/registro',
    name: 'registro',
    component: RegistroView
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router

