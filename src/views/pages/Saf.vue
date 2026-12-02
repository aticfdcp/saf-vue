<template>
  <CContainer fluid class="min-vh-100 d-flex flex-column">

    <!-- Barra superior -->
    <CRow class="justify-content-end align-items-center p-3">
      <CCol xs="auto">
        <CButton color="primary" @click="login">
          Iniciar sesión
        </CButton>
      </CCol>
    </CRow>

    <!-- Buscador principal -->
    <CRow class="flex-grow-1 justify-content-center align-items-center">
      <CCol xs="12" md="9" lg="7" xl="6">

        <div class="text-center mb-4">
          <h1 class="display-3 fw-bold text-primary mb-2">
            Saf Digital
          </h1>

          <p class="text-body-secondary">
            SECRETARÍA ACADÉMICA FACULTATIVA
          </p>
        </div>

        <CForm @submit.prevent="buscar">

          <CInputGroup class="border rounded-pill shadow-sm p-2">

            <CInputGroupText class="border-0 bg-transparent">
              <i class="bi bi-search text-body-secondary"></i>
            </CInputGroupText>

            <CFormInput v-model="busqueda" placeholder="Buscar resoluciones..." class="border-0 shadow-none"
              aria-label="Buscar resoluciones" />

            <CInputGroupText class="border-0 bg-transparent">
              <i class="bi bi-mic text-body-secondary"></i>
            </CInputGroupText>

          </CInputGroup>

          <div class="d-flex justify-content-center gap-2 mt-4">

            <CButton color="secondary" variant="outline" type="submit">
              Buscar
            </CButton>

            <CButton color="secondary" variant="outline" @click="router.push('/busqueda-avanzada')">
              Búsqueda avanzada
            </CButton>

          </div>

        </CForm>

      </CCol>
    </CRow>

    <!-- Pie de página -->
    <CRow class="py-3">
      <CCol class="text-center">
        <small class="text-body-secondary">
          Secretaría Académica Facultativa
        </small>
      </CCol>
    </CRow>

  </CContainer>
</template>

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
