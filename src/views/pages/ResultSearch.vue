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

            <CButton type="button" size="sm" class="rounded-pill px-3 py-2 action-btn login-btn" @click="irInicio">
              <i class="bi bi-house-door me-1"></i>
              Inicio
            </CButton>
          </div>

        </div>
      </div>
      
      <div v-if="avanzado.visible" class="serp-container py-3 px-3 px-md-4">
        <CRow>
          <CCol :xs="12" :sm="6" :md="6" :lg="6">
            <CInputGroup size="sm" class="mb-3">
              <CInputGroupText as="label" class="headercolor">
                <i class="bi bi-search me-2"></i>Por  :
              </CInputGroupText>
              <CFormSelect  required>
                <option value="">Seleccionar </option>
                <option value="Nombre">Nombre </option>
                <option value="Nombre">Hoja de Ruta </option>
                <option value="Nombre">Numero de Resolucion</option>
                <option value="Nombre">Fecha</option>
              </CFormSelect>
            </CInputGroup>
          </CCol>
          
        </CRow>
      </div>
    </header>

    <!-- Contenido principal -->
    <main class="flex-grow-1">
      <div class="serp-container px-3 px-md-4 pt-3 pb-5">

        <!-- Cargando -->
        <div v-if="cargando" class="py-5">
          <div class="d-flex align-items-center gap-3 text-secondary">
            <CSpinner size="sm" color="primary" />
            <span>Buscando resoluciones...</span>
          </div>
        </div>

        <!-- Error -->
        <div v-else-if="error" class="py-5">
          <div class="d-flex align-items-start gap-2 text-danger">
            <i class="bi bi-exclamation-circle fs-5 mt-1"></i>
            <div>
              <div class="fw-semibold">Ocurrió un problema</div>
              <div class="small">{{ error }}</div>
            </div>
          </div>
        </div>

        <!-- Resultados -->
        <template v-else-if="resultados.length">
          <div class="results-count mb-3">
            Cerca de {{ totalResultados.toLocaleString('es-BO') }} resultados
            <span v-if="consultaActiva">
              para <strong>"{{ consultaActiva }}"</strong>
            </span>
          </div>

          <article v-for="r in resultados" :key="r.id" class="result-item">
            <!-- Encabezado tipo sitio/ruta -->
            <div class="result-top d-flex align-items-center gap-2 mb-1">
              <span class="site-icon-circle">
                <i class="bi bi-file-earmark-pdf-fill"></i>
              </span>
              <div class="result-breadcrumb text-truncate">
                <span class="fw-medium text-dark">SAF Digital</span>
                <span class="mx-1">›</span>
                <span>{{ r.entidad }}</span>
                <template v-if="r.gestion">
                  <span class="mx-1">›</span>
                  <span>{{ r.gestion }}</span>
                </template>
              </div>
            </div>

            <!-- Título azul estilo Google -->
            <h2 class="result-title mb-1">
              <a href="#" class="result-link" @click.prevent="abrirResultado(r)">
                {{ r.resolucion || `Resolución ${r.numero || ''}` }}
              </a>
            </h2>

            <!-- Snippet / Descripción -->
            <p class="result-description mb-2" v-html="resaltarCoincidencia(
              r.descripcion || r.descriptor || r.detalle || 'Sin descripción disponible.'
            )"></p>

            <!-- Metadatos -->
            <div class="result-metadata d-flex flex-wrap align-items-center gap-3">
              <span v-if="r.fecha">
                <i class="bi bi-calendar3 me-1"></i>
                {{ r.fecha }}
              </span>

              <span v-if="r.hojaRuta">
                <i class="bi bi-file-text me-1"></i>
                Hoja de ruta <strong>{{ r.hojaRuta }}/{{ r.gestion }}</strong>
              </span>

              <span v-if="r.prefijo">
                <i class="bi bi-tag me-1"></i>
                {{ r.prefijo }}
              </span>
            </div>
          </article>
        </template>

        <!-- Sin resultados -->
        <div v-else-if="consultaActiva" class="empty-results py-5">
          <div class="empty-icon mb-2">
            <i class="bi bi-search"></i>
          </div>
          <h5 class="fw-semibold mb-2">
            No se encontraron resultados
          </h5>
          <p class="text-secondary mb-2">
            No encontramos documentos relacionados con
            <strong>"{{ consultaActiva }}"</strong>.
          </p>
          <p class="text-secondary small mb-0">
            Comprueba la escritura o prueba con palabras clave más generales.
          </p>
        </div>

        <!-- Estado inicial -->
        <div v-else class="py-5 text-secondary">
          <i class="bi bi-search fs-3 d-block mb-2"></i>
          <span>Introduce un término para buscar resoluciones.</span>
        </div>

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
import { ref, watch, computed, reactive } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getSearch } from '@/services/searchService'
import 'bootstrap-icons/font/bootstrap-icons.css'

const route = useRoute()
const router = useRouter()

const busqueda = ref('')
const resultados = ref([])
const totalResultados = ref(0)
const cargando = ref(false)
const error = ref('')
let solicitudActual = 0
const avanzado = reactive({
  visible:false,
  boton:'Avanzada',

})

const consultaActiva = computed(() => (route.query.q || '').toString().trim())

const buscar = () => {
  const consulta = busqueda.value.trim()
  if (!consulta) return

  router.push({
    name: 'resultados-busqueda',
    query: { q: consulta }
  })
}
const getAvanzado = () =>{
  if(avanzado.visible){
    avanzado.visible = false
    avanzado.boton = 'Avanzada'
  }else{
    avanzado.visible = true
    avanzado.boton = 'Cerrar'
  }
  
}

const cargarResultados = async (consulta) => {
  const idSolicitud = ++solicitudActual
  const limpia = (consulta || '').trim()

  if (!limpia) {
    resultados.value = []
    totalResultados.value = 0
    error.value = ''
    return
  }

  cargando.value = true
  error.value = ''

  try {
    const response = await getSearch(limpia)
    if (idSolicitud !== solicitudActual) return

    const data = response.data || {}
    resultados.value = data.resultados || []
    totalResultados.value = data.totalResultados ?? resultados.value.length
  } catch (e) {
    if (idSolicitud !== solicitudActual) return

    resultados.value = []
    totalResultados.value = 0
    error.value = 'No fue posible realizar la búsqueda. Intente nuevamente.'
  } finally {
    if (idSolicitud === solicitudActual) {
      cargando.value = false
    }
  }
}

watch(
  () => route.query.q,
  (nuevaConsulta) => {
    busqueda.value = nuevaConsulta || ''
    cargarResultados(nuevaConsulta || '')
  },
  { immediate: true }
)

const irInicio = () => {
  router.push('/')
}

const abrirBusquedaAvanzada = () => {
  router.push('/busqueda-avanzada')
}

const limpiarBusqueda = () => {
  busqueda.value = ''
}

const abrirResultado = (item) => {
  // Ajusta según tu ruta o URL del documento/PDF
  console.log(item)
  router.push({ name: 'detalle-resolucion', params: { idResolucion: item.token } })
  /*if (item.token) {
    window.open(item.url, '_blank', 'noopener,noreferrer')
  } else if (item.token) {
    
  }*/
}

// Escapa caracteres especiales para resaltar el término buscado de forma segura
const escaparRegex = (texto) => texto.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

const resaltarCoincidencia = (texto) => {
  const base = texto || ''
  const termino = consultaActiva.value
  if (!termino || !base) return base

  const palabras = termino
    .split(/\s+/)
    .map((p) => p.trim())
    .filter((p) => p.length >= 2)

  if (!palabras.length) return base

  const patron = new RegExp(`(${palabras.map(escaparRegex).join('|')})`, 'gi')
  return base.replace(patron, '<mark class="serp-highlight">$1</mark>')
}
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
