<template>
  <CContainer fluid class="min-vh-100 d-flex flex-column results-bg px-0">

    <!-- Header estilo Google -->
    <header class="serp-header sticky-top bg-white border-bottom">
      <div class="serp-container py-3 px-3 px-md-4">
        <div class="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3">

          <!-- Marca + Buscador -->
          <div class="d-flex flex-column flex-sm-row align-items-sm-center gap-3 flex-grow-1">
            <div class="d-flex align-items-center gap-2 brand-link flex-shrink-0" role="button" @click="irInicio">
              <div class="logo-badge-sm">
                <i class="bi bi-mortarboard-fill"></i>
              </div>
              <div class="lh-1">
                <div class="fw-bold brand-title-sm">Saf Digital</div>
                <div class="subtitle-text-sm text-uppercase">Secretaría Académica</div>
              </div>
            </div>

            <CForm @submit.prevent="buscar" class="search-form flex-grow-1">
              <div class="search-wrapper">
                <CInputGroup class="search-input-group">
                  <CFormInput v-model="busqueda" placeholder="Buscar resoluciones, documentos..."
                    class="border-0 shadow-none ps-4 py-2 bg-transparent" aria-label="Buscar resoluciones" />

                  <CInputGroupText v-if="busqueda" class="border-0 bg-transparent px-2" role="button"
                    title="Limpiar búsqueda" @click="limpiarBusqueda">
                    <i class="bi bi-x-lg text-secondary small"></i>
                  </CInputGroupText>

                  <span class="search-divider my-2"></span>

                  <button type="submit" class="btn border-0 bg-transparent px-3 search-submit-btn"
                    :disabled="cargando || !busqueda.trim()" aria-label="Buscar">
                    <i class="bi bi-search fs-6"></i>
                  </button>
                </CInputGroup>
              </div>
            </CForm>
          </div>

          <!-- Acciones secundarias -->
          <div class="d-flex align-items-center gap-2 flex-shrink-0">
            <CButton type="button" size="sm" class="rounded-pill px-3 py-2 action-btn outline-action"
              @click="getAvanzado">
              <i class="bi bi-sliders me-1"></i>
              {{ avanzado.boton }}
            </CButton>

            <CButton type="button" size="sm" class="rounded-pill px-3 py-2 action-btn outline-action" @click="irInicio">
              <i class="bi bi-house-door me-1"></i>
              Inicio
            </CButton>
          </div>

        </div>
      </div>
    </header>

    <!-- Contenido principal -->
    <main class="flex-grow-1">
      <div class="serp-container px-3 px-md-4 pt-3 pb-5">
        <CRow class="g-4 justify-content-center">

          <!-- COLUMNA IZQUIERDA: Visor de PDF -->
          <CCol :xs="12" :lg="9">
            <CCard class="shadow-sm">
              <CCardHeader class="py-2 px-3">
                <CRow class="align-items-center g-2">
                  <!-- Información -->
                  <CCol>
                    <div class="d-flex align-items-center gap-2">
                      <i class="bi bi-file-pdf text-danger fs-4"></i>
                      <div>
                        <div class="fw-semibold small">
                          RESOLUCIÓN HONORABLE CONSEJO FACULTATIVO {{ resolucion?.resolucion }}
                        </div>
                        <small class="text-body-secondary">
                          {{ isLoading ? 'Procesando documento...' : `${pageCount} página(s)` }}
                        </small>
                      </div>
                    </div>
                  </CCol>

                  <!-- Controles de paginación -->
                  <CCol xs="auto">
                    <div class="d-flex align-items-center gap-1">
                      <CButton color="secondary" variant="ghost" size="sm" :disabled="isLoading || page <= 1"
                        @click="page--" title="Página anterior">
                        <i class="bi bi-chevron-left"></i>
                      </CButton>

                      <span class="small text-body-secondary px-1">
                        {{ page }} / {{ pageCount }}
                      </span>

                      <CButton color="secondary" variant="ghost" size="sm" :disabled="isLoading || page >= pageCount"
                        @click="page++" title="Página siguiente">
                        <i class="bi bi-chevron-right"></i>
                      </CButton>
                    </div>
                  </CCol>
                </CRow>
              </CCardHeader>

              <CCardBody class="p-0 position-relative">
                <div v-if="isLoading" class="d-flex flex-column align-items-center justify-content-center py-5">
                  <CSpinner color="primary" />
                  <span class="text-body-secondary small mt-3">
                    Procesando documento PDF...
                  </span>
                </div>
                <!-- IMPORTANTE: VuePdfEmbed permanece montado -->
                <div :class="isLoading ? '' : 'pdf-preview-container bg-body-secondary p-2'">
                  <VuePdfEmbed :source="archivoUrl" :page="page" :scale="escala" @loaded="handleDocumentLoad"
                    @rendered="handleDocumentRender" />
                </div>
              </CCardBody>

              <CCardFooter class="py-2 px-3 bg-white">
                <small class="text-body-secondary">
                  Vista previa oficial · Secretaría Académica Facultativa
                </small>
              </CCardFooter>
            </CCard>
          </CCol>

          <!-- COLUMNA DERECHA: Panel de Acciones (Descargar + Iniciar Sesión) -->
          <CCol :xs="12" :lg="3">
            <div class="sticky-top" style="top: 88px; z-index: 10;">

              <!-- Tarjeta de Acciones del Documento -->
              <CCard class="shadow-sm mb-3">
                <CCardBody class="d-flex flex-column gap-2 p-3">
                  <div class="fw-semibold small text-uppercase text-body-secondary mb-1">
                    Acciones del documento
                  </div>

                  <!-- Botón Descargar PDF -->
                  <CButton color="danger"
                    class="w-100 text-white fw-medium d-flex align-items-center justify-content-center gap-2 rounded-pill py-2"
                    :disabled="isLoading || !archivoUrl" @click="descargarPdf">
                    <i class="bi bi-download"></i>
                    Descargar PDF
                  </CButton>

                  <hr class="my-2 text-body-tertiary" />

                  <div class="small text-body-secondary mb-1">
                    Para ver mas Detalles Inicia sesión
                  </div>

                  <!-- Botón Iniciar Sesión -->
                  <CButton color="primary" variant="outline"
                    class="w-100 fw-medium d-flex align-items-center justify-content-center gap-2 rounded-pill py-2"
                    @click="iniciarSesion">
                    <i class="bi bi-person-circle"></i>
                    Iniciar sesión
                  </CButton>
                </CCardBody>
              </CCard>

              <!-- Ficha rápida de metadatos (opcional pero útil al costado) -->
              <CCard v-if="resolucion" class="shadow-sm border-light-subtle">
                <CCardBody class="p-3 small">
                  <div class="fw-semibold text-body-secondary mb-2">Detalles</div>
                  <div v-if="resolucion.resolucion" class="mb-1">
                    <span class="text-body-secondary">Resolucion:</span>
                    <strong class="ms-1">{{ resolucion.resolucion }}</strong>
                  </div>
                  <div v-if="resolucion.fechaLiteral" class="mb-1">
                    <span class="text-body-secondary">Fecha:</span>
                    <strong class="ms-1">{{ resolucion.fechaLiteral }}</strong>
                  </div>
                  <div v-if="resolucion.gestion" class="mb-1">
                    <span class="text-body-secondary">Gestión:</span>
                    <strong class="ms-1">{{ resolucion.gestion }}</strong>
                  </div>
                  <div v-if="resolucion.carrera" class="mb-1">
                    <span class="text-body-secondary">Carrera:</span>
                    <strong class="ms-1">{{ resolucion.carrera }}</strong>
                  </div>
                  <div v-if="resolucion.hojaRuta">
                    <span class="text-body-secondary">Hoja de ruta:</span>
                    <strong class="ms-1">{{ resolucion.hojaRuta }}</strong>
                  </div>
                </CCardBody>
              </CCard>

            </div>
          </CCol>

        </CRow>
      </div>
    </main>

    <!-- Pie de página -->
    <footer class="border-top py-3 bg-light bg-opacity-50">
      <div class="serp-container px-3 px-md-4">
        <small class="footer-text">
          <i class="bi bi-shield-check me-1"></i>
          Secretaría Académica Facultativa · SAF Digital
        </small>
      </div>
    </footer>

  </CContainer>
</template>

<script setup>

const detalle = defineProps({
  idResolucion: {
    type: String,
    required: true
  }
})

import { onMounted, ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useAlert } from '@/composables/useAlert'
import { useResolucion } from '@/composables/useResolucion'
import VuePdfEmbed from 'vue-pdf-embed'
import { useSearch } from "@/composables/useSearch"

import 'bootstrap-icons/font/bootstrap-icons.css'
import 'vue-pdf-embed/dist/styles/annotationLayer.css'
import 'vue-pdf-embed/dist/styles/textLayer.css'

// ============================================================================
// 2. INICIALIZACIÓN DE STORES, COMPOSABLES Y ROUTER
// ============================================================================
const { dataLoading, close } = useAlert()
const { resolucion, getResolucionPublicoUse } = useResolucion()

const { busqueda, buscar, cargando, error } = useSearch()

const router = useRouter()

// ============================================================================
// 3. DATOS DEL USUARIO AUTENTICADO
// ============================================================================

// ============================================================================
// 4. DECLARACIONES DE VARIABLES
// ============================================================================

const archivoUrl = ref('')
const escala = ref(1.0)
const page = ref(1)
const isLoading = ref(true)
const pageCount = ref(0)

const avanzado = reactive({
  visible: false,
  boton: 'Avanzada',

})
// ============================================================================
// 5. FUNCIONES DE NAVEGACIÓN
// ============================================================================

const descargarPdf = () => {
  if (!archivoUrl.value) return

  const link = document.createElement('a')
  link.href = archivoUrl.value
  const nombreArchivo = resolucion.value?.resolucion
    ? `Resolucion-HCF-${resolucion.value.resolucion.replace(/\//g, '-')}.pdf`
    : 'resolucion-saf.pdf'

  link.setAttribute('download', nombreArchivo)
  link.setAttribute('target', '_blank')
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}

// Redirección o apertura de modal de login
const iniciarSesion = () => {
  router.push({ name: 'Authentication' })
}

const handleDocumentRender = () => {
  isLoading.value = false
}

const handleDocumentLoad = (pdf) => {
  pageCount.value = pdf.numPages
  page.value = 1
  isLoading.value = false
}

const getAvanzado = () => {
  if (avanzado.visible) {
    avanzado.visible = false
    avanzado.boton = 'Avanzada'
  } else {
    avanzado.visible = true
    avanzado.boton = 'Cerrar'
  }

}

const irInicio = () => {
  router.push('/')
}

const limpiarBusqueda = () => {
  busqueda.value = ''
}

const getLoadData = () => {
  archivoUrl.value = resolucion.value.archivoUrl

}
// ============================================================================
// 6. CICLO DE VIDA DEL COMPONENTE
// ============================================================================
onMounted(async () => {
  dataLoading()
  try {
    await getResolucionPublicoUse(detalle.idResolucion)
    getLoadData()
  } finally {
    await close()
  }
})


</script>

<style scoped>
.results-bg {
  background: #ffffff;
}

.serp-container {
  max-width: 1120px;
  margin: 0 auto;
}

.serp-header {
  z-index: 1020;
}

.brand-link {
  cursor: pointer;
}

.logo-badge-sm {
  width: 38px;
  height: 38px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #183b67, #3679bd);
  color: #ffffff;
  font-size: 1.1rem;
}

.brand-title-sm {
  color: #183b67;
  font-size: 1.1rem;
  letter-spacing: -0.5px;
}

.subtitle-text-sm {
  color: #66758a;
  font-size: 0.65rem;
  letter-spacing: 0.8px;
}

.search-form {
  max-width: 640px;
}

.search-wrapper {
  border: 1px solid #dfe1e5;
  border-radius: 24px;
  background: #ffffff;
  box-shadow: 0 1px 6px rgba(32, 33, 36, 0.12);
  transition: box-shadow 0.2s, border-color 0.2s;
}

.search-wrapper:hover,
.search-wrapper:focus-within {
  border-color: transparent;
  box-shadow: 0 2px 8px rgba(32, 33, 36, 0.22);
}

.search-input-group {
  min-height: 44px;
  align-items: center;
}

.search-divider {
  width: 1px;
  height: 22px;
  background-color: #dadce0;
}

.search-submit-btn {
  color: #245b94;
}

.search-submit-btn:disabled {
  color: #9aa0a6;
}

.action-btn {
  font-size: 0.85rem;
  transition: all 0.2s;
}

.login-btn {
  background: #ffffff;
  color: #183b67;
  border: 1px solid #dadce0;
}

.outline-action {
  background: #ffffff;
  color: #245b94;
  border: 1px solid #d5e0ec;
}

.outline-action:hover {
  background: #f1f6fb;
  color: #194574;
}

/* Columna de resultados alineada a la izquierda en escritorio */
.results-count,
.result-item,
.empty-results {
  max-width: 952px;
}

.results-count {
  color: #70757a;
  font-size: 0.875rem;
}

.result-item {
  padding: 10px 12px;
  margin-left: -12px;
  margin-bottom: 18px;
  border-radius: 10px;
  transition: background-color 0.15s ease;
}

.result-item:hover {
  background-color: #f8f9fa;
}

.site-icon-circle {
  width: 26px;
  height: 26px;
  border-radius: 50%;
  background-color: #f1f3f4;
  color: #245b94;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 0.8rem;
  flex-shrink: 0;
}

.result-breadcrumb {
  color: #4d5156;
  font-size: 0.82rem;
}

.result-title {
  font-size: 1.2rem;
  font-weight: 400;
  line-height: 1.35;
}

.result-link {
  color: #1a0dab;
  text-decoration: none;
}

.result-link:hover {
  text-decoration: underline;
}

.result-description {
  color: #4d5156;
  font-size: 0.9rem;
  line-height: 1.58;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

:deep(.serp-highlight) {
  background-color: transparent;
  color: #202124;
  font-weight: 600;
  padding: 0;
}

.result-metadata {
  color: #70757a;
  font-size: 0.8rem;
}

.empty-icon {
  color: #9aa8b8;
  font-size: 2.4rem;
}

.footer-text {
  color: #70757a;
}
</style>
