import { createRouter, createWebHistory } from 'vue-router'

import PortfolioComponent from '@/components/portfolio_component.vue'

// Solo existe la raíz: la navegación entre vistas vive en usePortfolioNav (historial sin URL)
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', component: PortfolioComponent },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
})

export default router
