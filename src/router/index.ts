import { createRouter, createWebHistory } from '@ionic/vue-router'

import HomePage from '../views/HomePage.vue'
import EventosPage from '../views/EventosPage.vue'
import FavoritosPage from '../views/FavoritosPage.vue'
import PerfilPage from '../views/PerfilPage.vue'

const routes = [
  {
    path: '/',
    redirect: '/home'
  },
  {
    path: '/home',
    component: HomePage
  },
  {
    path: '/eventos',
    component: EventosPage
  },
  {
    path: '/favoritos',
    component: FavoritosPage
  },
  {
    path: '/perfil',
    component: PerfilPage
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router