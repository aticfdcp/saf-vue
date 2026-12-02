<template>
  <CRow>
    <!-- ==================================================================== -->
    <!-- Tarjeta: Crear Solicitud de Fondos                                   -->
    <!-- ==================================================================== -->
    <CCol :xs="12" :sm="6" :md="4" :lg="3">
      <div class="d-md-none mb-3"></div>
      <CCard class="mb-4 mb-sm-0">
        <!-- Cabecera de la tarjeta con estilo limpio y profesional -->
        <CCardHeader class="headercolor">
          <i class="bi bi-folder-fill me-2"></i>
          <span class="text-white">Resoluciones</span>
        </CCardHeader>

        <!-- Cuerpo de la tarjeta con icono estilizado y espaciado adecuado -->
        <CCardBody class="text-center d-flex flex-column align-items-center justify-content-center py-4">
          <div class="icon-container mb-3 text-primary bg-light p-3 rounded-circle shadow-inner">
            
            <i class="bi bi-folder-fill display-4"></i>
          </div>
          <h6 class="fw-bold text-dark mb-1">Resoluciones</h6>
          <p class="text-muted small mb-0">Gestion de Resoluciones.</p>
        </CCardBody>

        <!-- Pie de tarjeta con botón destacado -->
        <CCardFooter class="text-center pb-3">
          <CButton color="primary" variant="outline" size="sm" class="w-75 rounded-pill shadow-sm py-2" @click="getResolucion">
            <i class="bi bi-arrow-right-circle me-1"></i> Ingresar
          </CButton>
        </CCardFooter>
      </CCard>
    </CCol>

    <!-- ==================================================================== -->
    <!-- Tarjeta: Rendición de Gastos                                   -->
    <!-- ==================================================================== -->
    <CCol :xs="12" :sm="6" :md="4" :lg="3">
      <div class="d-md-none mb-3"></div>
      <CCard class="mb-4 mb-sm-0">
        <!-- Cabecera de la tarjeta con estilo limpio y profesional -->
        <CCardHeader class="headercolor">
          <i class="bi bi-mortarboard-fill me-2"></i>
          <span class="text-white">Unidades Academicas</span>
        </CCardHeader>

        <!-- Cuerpo de la tarjeta con icono estilizado y espaciado adecuado -->
        <CCardBody class="text-center d-flex flex-column align-items-center justify-content-center py-4">
          <div class="icon-container mb-3 text-warning bg-light p-3 rounded-circle shadow-inner">
            <i class="bi bi-mortarboard-fill display-4"></i>
          </div>
          <h6 class="fw-bold text-dark mb-1">Unidades Academcias</h6>
          <p class="text-muted small mb-0">Gestion de Unidades Academicas de la Facultad.</p>
        </CCardBody>

        <!-- Pie de tarjeta con botón destacado -->
        <CCardFooter class="text-center pb-3">
          <CButton color="warning" variant="outline" size="sm" class="w-75 rounded-pill shadow-sm py-2 text-dark"
            @click="getUnidades">
            <i class="bi bi-arrow-right-circle me-1"></i> Ingresar
          </CButton>
        </CCardFooter>
      </CCard>
    </CCol>
  </CRow>
</template>
<script setup>

// ============================================================================
// 1. IMPORTACIONES
// ============================================================================
import { ref, onMounted } from 'vue'
import { useAuthStore } from '@/stores/authStores'
import { useAlert } from '@/composables/useAlert'
import { useRouter } from 'vue-router'
import 'bootstrap-icons/font/bootstrap-icons.css'

// ============================================================================
// 2. INICIALIZACIÓN DE STORES, COMPOSABLES Y ROUTER
// ============================================================================
const auth = useAuthStore()
const { success } = useAlert()
const router = useRouter()


// ============================================================================
// 3. DATOS DEL USUARIO AUTENTICADO
// ============================================================================
const pernicions = ref(auth.pernicions)
const pass = auth.pass
const rol = ref(auth.rol)

// ============================================================================
// 4. DECLARACIONES DE VARIABLES
// ============================================================================
const admin = ref(rol.value === 'ADMIN' ? true : false)

// ============================================================================
// 5. FUNCIONES DE NAVEGACIÓN
// ============================================================================

const getResolucion = () => {
  router.push({ name: 'Resoluciones' })
}

const getUnidades = () => {
  router.push({ name: 'Entidades' })
}

const getSettings = () => {
  router.push({ name: 'LocalSettings' })
}

const getFormSrf = () => {
  router.push({ name: 'FormularioSRF' })
}

const getFormRdg = () => {
  router.push({ name: 'FormularioRDG' })
}

const getUsuarios = () => {
  router.push({ name: 'UsuariosMenu' })
}

const getDependencias = () => {
  router.push({ name: 'Dependencias' })
}

const updatePass = async () => {
  if (pass === true) {
    await success('¡Bienvenido!', 'Por seguridad, por favor actualiza tu contraseña.')
    router.push({ name: 'Profile' })
  }
}
// ============================================================================
// 6. CICLO DE VIDA DEL COMPONENTE
// ============================================================================
onMounted(() => {
  updatePass()
})
// ============================================================================
// 7. CONFIGURACIÓN VISUAL
// ============================================================================
</script>
