import { defineStore } from 'pinia'
import * as authService from '@/services/authService'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null,
    timer: null,
    token: localStorage.getItem('token') || null,
    expiresAt: Number(localStorage.getItem('expiresAt')) || null,
    nombre: localStorage.getItem('nombre') || null,
    correo: localStorage.getItem('correo') || null,
    pass: localStorage.getItem('pass') || null,
    idUsuario: localStorage.getItem('idUsuario') || null,
    loading: false,
    tiempoRestante: 0,
    countdownTimer: null,
  }),

  getters: {
    isAuthenticated: (state) => !!state.token,
  },

  actions: {
    async login(credentials) {
      this.loading = true
      try {
        const { data } = await authService.login(credentials)
        if (data.correo !== "0") {
          this.token = data.token
          this.expiresAt = data.expiresAt
          this.nombre = data.nombre
          this.correo = data.correo
          this.idUsuario = data.idUsuario
          this.pass = data.pass

          localStorage.setItem('token', data.token)
          localStorage.setItem('expiresAt', data.expiresAt)
          localStorage.setItem('correo', data.correo)
          localStorage.setItem('pass', data.pass)
          localStorage.setItem('nombre', data.nombre)
          localStorage.setItem('idUsuario', data.idUsuario)

          this.startExpirationTimer()
          //await this.fetchUser()
          this.user = {
            user: data.user,
            nombre: data.nombre,
            email: data.correo,
          }
          return data
        }
        else
          return data
      } catch (e) {
        return false
      } finally {
        this.loading = false
      }
    },

    /*async fetchUser() {
      try {
        const { data } = await authService.getMe()
        this.user = data
      } catch (e) {
        this.logout()
      }
    },*/

    logout() {
      if (this.timer) {
        clearTimeout(this.timer)
        this.timer = null
      }

      if (this.countdownTimer) {
        clearInterval(this.countdownTimer)
        this.countdownTimer = null
      }

      this.user = null
      this.token = null
      this.expiresAt = null
      this.nombre = null
      this.correo = null
      this.idUsuario = null
      
      localStorage.removeItem('token')
      localStorage.removeItem('expiresAt')
      localStorage.removeItem('persona')
      localStorage.removeItem('correo')
      localStorage.removeItem('pass')
      localStorage.removeItem('nombre')
      localStorage.removeItem('idUsuario')

      //router.replace({ name: 'Login' })
      window.location.href = '/'
    },

    /*async refresh() {
      try {
        const { data } = await authService.refreshToken(this.token)
        this.token = data.token
        localStorage.setItem('token', data.token)
      } catch (e) {
        this.logout()
      }
    },*/

    startExpirationTimer() {
      if (this.timer) {
        clearTimeout(this.timer)
      }

      if (!this.expiresAt) {
        return
      }

      const tiempo = this.expiresAt - Date.now()

      if (tiempo <= 0) {
        this.logout()
        return
      }

      this.timer = setTimeout(() => {
        this.logout()
      }, tiempo)

      this.startCountdown()
    },

    initSession() {
      if (!this.token || !this.expiresAt) {
        return
      }
      this.startExpirationTimer()
    },

    startCountdown() {
      if (this.countdownTimer) {
        clearInterval(this.countdownTimer)
      }
      if (!this.expiresAt) {
        this.tiempoRestante = 0
        return
      }
      const actualizar = () => {
        const restante = this.expiresAt - Date.now()
        if (restante <= 0) {
          this.tiempoRestante = 0
          clearInterval(this.countdownTimer)
          this.countdownTimer = null
          return
        }
        this.tiempoRestante = restante
      }
      actualizar()
      this.countdownTimer = setInterval(actualizar, 1000)
    },
  }
})