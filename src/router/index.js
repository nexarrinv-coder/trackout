import { createRouter, createWebHistory } from 'vue-router'
import Home from '@/pages/Home.vue'
import About from '@/pages/About.vue'
import Contact from '@/pages/Contact.vue'
import P404 from '@/pages/P404.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      name: 'home',
      path: '/',
      component: Home
    },
    {
      name: 'About',
      path: '/about',
      component: About
    },
    {
      name: 'Contact',
      path: '/contact',
      component: Contact
    },
    {
      name: 'P404',
      path: '/:pathMatch(.*)*',
      component: P404
    }
  ],
})

export default router
