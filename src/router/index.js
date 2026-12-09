/**
 * router/index.js - Vue Router Configuration
 *
 * This file configures the application routing using Vue Router 5.
 * It defines all routes and navigation structure for the SPA.
 *
 * Routing Features:
 * - Hash-based routing (createWebHashHistory) for static hosting compatibility
 * - Lazy loading for all route components (code splitting)
 * - Nested routes for layout-based navigation
 * - Automatic scroll to top on navigation
 *
 * Route Structure:
 * - Protected routes: Wrapped in DefaultLayout with sidebar and header
 * - Public routes: Login, Register, 404, 500 pages without layout
 *
 * Adding New Routes:
 * 1. Import component (use dynamic import for code splitting)
 * 2. Add route object to appropriate section
 * 3. Update _nav.js for sidebar navigation (if needed)
 *
 * @see https://router.vuejs.org/
 */

import { h, resolveComponent } from 'vue'
import { createRouter, createWebHashHistory } from 'vue-router'
import { useAuthStore } from '@/stores/authStores'

import DefaultLayout from '@/layouts/DefaultLayout'

/**
 * Application routes configuration
 * @type {Array<Object>}
 */
const routes = [
  {
    path: '/',
    name: 'inicio',
    component: () => import('@/views/pages/Saf.vue'),
  },
  {
    path: "/resultados-busqueda",
    name: "resultados-busqueda",
    component: () => import("@/views/pages/ResultSearch.vue")
  },
  {
    path: "/detalle-resolucion/:idResolucion",
    name: "detalle-resolucion",
    component: () => import("@/views/pages/DetalleView.vue"),
    props: true
  },
  {
    path: '/home',
    name: 'Home',
    component: DefaultLayout,
    meta: { requiresAuth: true },
    redirect: '/dashboard',
    children: [
      {
        path: '/dashboard',
        name: 'Dashboard',
        component: () =>
          import('@/views/dashboard/Dashboard.vue'),
      },
      {
        path: '/entidades',
        name: 'Entidades',
        component: () =>
          import('@/views/entidad/ListaView.vue'),
      },
      {
        path: '/resolucion',
        name: 'Resoluciones',
        component: {
          render() {
            return h(resolveComponent('router-view'))
          },
        },
        redirect: '/resolucion/lista',
        children: [
          {
            path: 'lista',
            name: 'Lista',
            component: () => import('@/views/resolucion/ListaView.vue'),
          },
          {
            path: 'detalle/:idResolucion',
            name: 'DetalleSaf',
            meta: { title: 'Detalle' },
            component: () => import('@/views/resolucion/DetalleView.vue'),
            props: true
          },
        ],
      },
    ],
  },
  {
    path: '/authentication',
    redirect: '/authentication/login',
    name: 'Authentication',
    component: {
      render() {
        return h(resolveComponent('router-view'))
      },
    },
    children: [
      {
        path: 'login',
        name: 'Login',
        component: () => import('@/views/authentication/Login.vue'),
      },
      {
        path: 'register',
        name: 'Register',
        component: () => import('@/views/authentication/Register.vue'),
      },
      {
        path: 'check-email',
        name: 'Check Email',
        component: () => import('@/views/authentication/CheckEmail.vue'),
      },
      {
        path: 'reset-password',
        name: 'Reset Password',
        component: () => import('@/views/authentication/ResetPassword.vue'),
      },
      {
        path: 'change-password',
        name: 'Change Password',
        component: () => import('@/views/authentication/ChangePassword.vue'),
      },
      {
        path: 'password-changed',
        name: 'Password Changed',
        component: () => import('@/views/authentication/PasswordChanged.vue'),
      },
    ],
  },
  {
    path: '/error-pages',
    redirect: '/error-pages/404',
    name: 'Error pages',
    component: {
      render() {
        return h(resolveComponent('router-view'))
      },
    },
    children: [
      {
        path: '404',
        name: 'Page404',
        component: () => import('@/views/error-pages/Page404.vue'),
      },
      {
        path: '500',
        name: 'Page500',
        component: () => import('@/views/error-pages/Page500.vue'),
      },
    ],
  },
]

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior() {
    // always scroll to top
    return { top: 0 }
  },
})
router.beforeEach(async (to) => {
  console.log('➡️ TO:', to.name)
  const auth = useAuthStore()
  const token = auth.token || localStorage.getItem('token')
  /*if (token && !auth.user) {
    auth.fetchUser()
  }*/

  if (to.meta.requiresAuth && !token) {
    return { name: 'Login' }
  }

  if (to.name === 'Login' && token) {
    return { name: 'Dashboard' }
  }

  return true
})

export default router
