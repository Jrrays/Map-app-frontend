import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/userAuth'
import HomeView from '@/views/HomeView.vue'
import LoginView from '@/views/LoginView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      redirect: '/home'
    },
    {
      path: '/home',
      name: 'home',
      component: HomeView,
      meta: {
        requiresAuth: true
      }
    },
    {
      path: '/login',
      name: 'login',
      component: LoginView
    }
  ],
})

router.beforeEach((to) => {
  const store = useAuthStore()
  if (to.meta.requiresAuth) {
    if (store.isAuthenticated) {
      return
    } else {
      return "/login"
    }
} else {
  return
}
})

export default router
