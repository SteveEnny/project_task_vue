import HomeView from '@/views/HomeView.vue'
import { h } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/projects',
      name: 'projects',
      component: () => import('@/views/ProjectView.vue'),
    },
    {
      path: '/projects/:id',
      name: 'single-project',
      component: () => import('@/views/SingleProject.vue'),
    },
    {
      path: '/:catchAll(.*)*',
      name: 'not-found',
      component: h('p', { style: { padding: '1rem', color: 'red' } }, '404 Not Found'),
    },
  ],
})

export default router
