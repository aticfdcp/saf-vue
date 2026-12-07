
<template>
  <CContainer fluid class="min-vh-100 d-flex flex-column hero-bg">

    <!-- Barra superior -->
    <CRow class="justify-content-end align-items-center p-3 p-md-4">
      <CCol xs="auto">
        <CButton class="rounded-pill px-4 shadow-sm login-btn" @click="login">
          <i class="bi bi-box-arrow-in-right me-2"></i>
          Iniciar sesión
        </CButton>
      </CCol>
    </CRow>

    <!-- Contenido principal -->
    <CRow class="justify-content-center align-items-center px-3">
      <CCol xs="12" md="10" lg="8" xl="6">

        <div class="text-center mb-5">
          <div class="logo-badge mx-auto mb-4">
            <i class="bi bi-mortarboard-fill"></i>
          </div>
          <h1 class="display-2 fw-bold brand-title mb-3">
            Saf Digital
          </h1>
          <p class="text-uppercase fw-semibold letter-spacing subtitle-text">
            Secretaría Académica Facultativa
          </p>
        </div>

        <CForm @submit.prevent="buscar" class="search-form">
          <div class="search-wrapper">
            <CInputGroup class="search-input-group">
              <CInputGroupText class="border-0 bg-transparent ps-4">
                <i class="bi bi-search search-icon fs-5"></i>
              </CInputGroupText>
              <CFormInput
                v-model="busqueda"
                placeholder="Buscar resoluciones, documentos..."
                class="border-0 shadow-none py-3 bg-transparent"
                aria-label="Buscar resoluciones"
              />
              <CInputGroupText class="border-0 bg-transparent pe-4">
                <i class="bi bi-mic-fill fs-5 mic-icon"></i>
              </CInputGroupText>
            </CInputGroup>
          </div>

          <div class="d-flex justify-content-center gap-3 mt-4 flex-wrap">
            <CButton type="submit" class="rounded-pill px-4 py-2 shadow-sm action-btn primary-action">
              <i class="bi bi-search me-2"></i>
              Buscar
            </CButton>
            <CButton class="rounded-pill px-4 py-2 action-btn outline-action"
              @click="router.push('/busqueda-avanzada')">
              <i class="bi bi-sliders me-2"></i>
              Búsqueda avanzada
            </CButton>
          </div>
        </CForm>

      </CCol>
    </CRow>

    <!-- Pie de página -->
    <CRow class="py-4">
      <CCol class="text-center">
        <small class="footer-text">
          <i class="bi bi-shield-check me-1"></i>
          Secretaría Académica Facultativa
        </small>
      </CCol>
    </CRow>

  </CContainer>
</template>

<style scoped>

/* Fondo general */
.hero-bg {
  background-color: #f4f6f9;
}

/* Logo institucional */
.logo-badge {
  width: 80px;
  height: 80px;
  border-radius: 24px;
  background-color: #2455a4;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #ffffff;
  font-size: 2.2rem;
  box-shadow: 0 8px 20px rgba(36, 85, 164, 0.20);
  transition: all 0.25s ease;
}

.logo-badge:hover {
  transform: translateY(-3px);
  box-shadow: 0 12px 25px rgba(36, 85, 164, 0.25);
}

/* Título */
.brand-title {
  color: #193b70;
  letter-spacing: -1px;
}

/* Subtítulo */
.subtitle-text {
  color: #64748b;
  letter-spacing: 2px;
  font-size: 0.85rem;
}

/* Buscador */
.search-wrapper {
  position: relative;
}

.search-input-group {
  background-color: #ffffff;
  border-radius: 999px;
  padding: 0.35rem;
  border: 2px solid #e2e8f0;
  box-shadow: 0 6px 20px rgba(15, 23, 42, 0.05);
  transition: all 0.25s ease;
}

.search-input-group:focus-within {
  border-color: #2455a4;
  box-shadow: 0 8px 24px rgba(36, 85, 164, 0.14);
  transform: translateY(-2px);
}

.search-icon {
  color: #64748b;
}

.mic-icon {
  color: #64748b;
  cursor: pointer;
  transition: color 0.2s ease;
}

.mic-icon:hover {
  color: #2455a4;
}

/* Botones */
.action-btn {
  transition: all 0.2s ease;
  font-weight: 500;
}

/* Botón principal */
.primary-action {
  background-color: #2455a4;
  border-color: #2455a4;
  color: #ffffff;
}

.primary-action:hover,
.primary-action:focus {
  background-color: #193b70;
  border-color: #193b70;
  color: #ffffff;
  transform: translateY(-2px);
  box-shadow: 0 6px 16px rgba(36, 85, 164, 0.25);
}

/* Botón secundario */
.outline-action {
  background-color: #ffffff;
  border: 1.5px solid #2455a4;
  color: #2455a4;
}

.outline-action:hover,
.outline-action:focus {
  background-color: #eff5fc;
  border-color: #193b70;
  color: #193b70;
  transform: translateY(-2px);
}

/* Inicio de sesión */
.login-btn {
  background-color: #2455a4;
  border-color: #2455a4;
  color: #ffffff;
  transition: all 0.2s ease;
}

.login-btn:hover,
.login-btn:focus {
  background-color: #193b70;
  border-color: #193b70;
  color: #ffffff;
  transform: translateY(-1px);
  box-shadow: 0 6px 14px rgba(36, 85, 164, 0.25);
}

/* Pie de página */
.footer-text {
  color: #64748b;
}

.footer-text i {
  color: #2455a4;
}

/* Adaptación móvil */
@media (max-width: 576px) {
  .brand-title {
    font-size: 3rem;
  }

  .logo-badge {
    width: 64px;
    height: 64px;
    font-size: 1.8rem;
  }

  .subtitle-text {
    font-size: 0.72rem;
    letter-spacing: 1.3px;
  }
}

</style>


<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import 'bootstrap-icons/font/bootstrap-icons.css'

const router = useRouter()
const busqueda = ref('')

const buscar = () => {
  if (!busqueda.value.trim()) return

  console.log('Buscar:', busqueda.value)
  // Aquí conectarás tu servicio de búsqueda
}

const login = () => {
  router.push({ name: 'Authentication' })
}

</script>
