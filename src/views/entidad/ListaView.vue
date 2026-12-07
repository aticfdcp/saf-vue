<template>
  <CRow>
    <!-- ================================================================ -->
    <!-- Tarjetas de Centros de Costo                                     -->
    <!-- ================================================================ -->

    <CCol :xs="12" :sm="12" :md="6" :lg="6" v-for="(value, index) in listaEntidad" :key="value.idEntidad" class="mb-4">
      <CCard class="h-100 shadow-sm border-0">
        <!-- Encabezado -->
        <CCardHeader class="headercolor py-3">
          <CRow class="align-items-center g-2">
            <CCol xs="auto">
              <div class="bg-white bg-opacity-25 rounded p-2">
                <i class="bi bi-building fs-4 text-white"></i>
              </div>
            </CCol>

            <CCol>
              <div class="text-white fw-semibold">{{ value.nombre }}</div>
              <div class="text-white small opacity-75">TRAMITES | {{ value.sigla }}</div>
              
            </CCol>
          </CRow>
        </CCardHeader>

        <!-- Contenido -->
        <!-- Contenido -->
        <CCardBody class="p-3">
          <CListGroup flush v-if="value.tramites?.length">
            
            <CListGroupItem v-for="tramite in value.tramites" :key="tramite.idTramite" class="px-0 py-3 border-bottom">
              <!-- Nivel 1: Trámite / Centro de costo principal -->
              <div class="d-flex align-items-center justify-content-between gap-2">
                <div class="d-flex align-items-center gap-2 min-w-0">
                  <div
                    class="bg-warning-subtle text-warning rounded-2 p-2 d-flex align-items-center justify-content-center flex-shrink-0">
                    <i class="bi bi-archive-fill fs-6"></i>
                  </div>
                  <span class="fw-semibold text-body text-truncate">
                    {{ tramite.nombre }}
                  </span>
                </div>

                <div class="d-flex align-items-center gap-2 flex-shrink-0">
                  <CBadge color="secondary" variant="outline"
                    class="d-inline-flex align-items-center gap-1 rounded-pill px-2 py-1" title="Cantidad de carpetas">
                    <i class="bi bi-diagram-2"></i>
                    <span>{{ tramite.carpetas?.length ?? 0 }}</span>
                  </CBadge>

                  <CButton color="primary" variant="ghost" size="sm" class="rounded-pill px-2 py-1"
                    title="Agregar carpeta" @click="clickModalTramite(true, tramite, 'CARPETA')">
                    <i class="bi bi-plus-lg me-1"></i>Carpeta
                  </CButton>
                </div>
              </div>

              <!-- Nivel 2: Carpetas -->
              <div v-if="tramite.carpetas?.length"
                class="ms-3 mt-3 ps-3 border-start border-2 border-primary-subtle d-flex flex-column gap-2">
                <div v-for="carpeta in tramite.carpetas" :key="carpeta.idTramite">
                  <div class="d-flex align-items-center justify-content-between gap-2">
                    <div class="d-flex align-items-center gap-2 min-w-0">
                      <i class="bi bi-folder text-primary flex-shrink-0"></i>
                      <span class="fw-medium small text-body text-truncate">
                        <CButton color="secondary" class="px-2 py-0 text-nowrap" variant="ghost" size="sm"
                          @click="clickModalTramite(true, carpeta, 'SECCION')">
                          {{ carpeta.nombre }}
                        </CButton>
                      </span>
                    </div>

                    <CButton color="success" variant="ghost" size="sm"
                      class="rounded-pill px-2 py-0 text-nowrap custom-hover-btn" title="Agregar sección"
                      @click="clickModalTramite(true, carpeta, 'SECCION')">
                      <i class="bi bi-plus-lg me-1"></i>Sección
                    </CButton>
                  </div>

                  <!-- Nivel 3: Secciones -->
                  <div v-if="carpeta.carpetas?.length"
                    class="ms-3 mt-2 ps-3 border-start border-2 border-secondary-subtle d-flex flex-column gap-1">
                    <div v-for="seccion in carpeta.carpetas" :key="seccion.idTramite"
                      class="d-flex align-items-center gap-2 py-1 px-2 rounded bg-body small text-body-secondary">
                      <i class="bi bi-file-earmark-text text-secondary flex-shrink-0"></i>
                      <span class="text-truncate">{{ seccion.nombre }}</span>
                    </div>
                  </div>
                </div>
              </div>
            </CListGroupItem>
          </CListGroup>

          <!-- Estado vacío -->
          <div v-else class="text-center text-body-secondary py-5">
            <div class="bg-body-tertiary rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
              style="width: 56px; height: 56px;">
              <i class="bi bi-inbox fs-4"></i>
            </div>
            <div class="fw-medium small text-body">No hay trámites registrados</div>
            <div class="small text-body-secondary mt-1">Los trámites creados aparecerán organizados aquí.</div>
          </div>
        </CCardBody>

        <!-- Pie -->
        <CCardFooter class="px-3 pb-3 text-end">
          <CButton color="success" size="sm" class="text-white" @click="clickModalTramite(true, value, 'TRAMITE')">
            <i class="bi bi-archive me-2"></i> Agregar Tamite
          </CButton>
        </CCardFooter>
      </CCard>
    </CCol>

    <!-- ==================================================================== -->
    <!-- Modal para Agregar Entidades                                 -->
    <!-- ==================================================================== -->
    <CModal backdrop="static" alignment="center" size="lg" :visible="modalAgregar" @close="clickModalAgregar(false)">
      <CForm @submit.prevent="agregarEntidad">
        <!-- Encabezado del Modal -->
        <CModalHeader class="headercolor text-white py-3">
          <CModalTitle class="d-flex align-items-center">
            <i class="bi bi-folder-plus me-2"></i>
            <span class="fs-6">AGREGAR ENTIDAD</span>
          </CModalTitle>
        </CModalHeader>

        <!-- Cuerpo del Modal -->
        <CModalBody class="py-4">

          <CInputGroup size="sm" class="mb-3">
            <CInputGroupText class="headercolor" as="label">
              <i class="bi bi-building text-white me-2"></i> Unidad :
            </CInputGroupText>
            <CFormInput type="text" v-model="datos.nombre" placeholder="Unidad Academica Facultativa" required />
          </CInputGroup>

          <CInputGroup size="sm" class="mb-3">
            <CInputGroupText class="headercolor" as="label">
              <i class="bi bi-braces me-2"></i> Sigla :
            </CInputGroupText>
            <CFormInput type="text" v-model="datos.sigla" placeholder="Sigla de la Unidad Academica" maxlength="5"
              required />
          </CInputGroup>

          <CInputGroup size="sm" class="mb-3">
            <CInputGroupText class="headercolor" as="label">
              <i class="bi bi-braces-asterisk me-2"></i>Tipo :
            </CInputGroupText>
            <CFormSelect v-model="datos.tipo" required>
              <option value="">Tipo</option>
              <option value="CARRERA">CARRERA</option>
              <option value="UNIDAD">UNIDAD</option>
              <option value="PROGRAMA">PROGRAMA</option>
            </CFormSelect>
          </CInputGroup>

        </CModalBody>

        <!-- Pie de Página / Botones de Acción -->
        <CModalFooter>
          <CButton @click="clickModalAgregar(false)" color="danger" class="text-white" size="sm">
            <CIcon icon="cil-x" class="me-1" />
            Cancelar
          </CButton>
          <CButton type="submit" color="success" class="text-white" size="sm">
            <CIcon icon="cil-check-alt" class="me-1" />
            Agregar
          </CButton>
        </CModalFooter>
      </CForm>
    </CModal>

    <!-- ==================================================================== -->
    <!-- Modal para Agregar un tramite                                   -->
    <!-- ==================================================================== -->
    <CModal :visible="modalTramite" alignment="center" backdrop="static" size="lg" @close="clickModalTramite(false)">
      <CForm @submit.prevent="agregarTramite">
        <CModalHeader class="headercolor">
          <CModalTitle class="d-flex align-items-center">
            <i class="bi bi-folder-plus me-2"></i>
            <span class="fs-6">AGREGAR {{ modal.titulo }}</span>
          </CModalTitle>
        </CModalHeader>
        <CModalBody>
          <CAlert color="light" class="d-flex align-items-start mb-4">
            <CIcon icon="cil-info" size="xl" class="me-2 flex-shrink-0" />
            <div>
              <strong>Información importante</strong>
              <p class="mb-0 mt-1">
                Estás a punto de crear: {{ modal.titulo }}.
              </p>
            </div>
          </CAlert>

          <CInputGroup size="sm" class="mb-3">
            <CInputGroupText class="headercolor" as="label">
              <i class="bi bi-folder-plus me-2"></i> {{ modal.label }} :
            </CInputGroupText>
            <CFormInput list="lista-tramites" v-model="tramite.nombre" type="text" placeholder="Tipo de tramite"
              required />
            <datalist id="lista-tramites">
              <option v-for="(item, index) in listaTramite" :key="index" :value="item.nombre">
                {{ item.nombre }}
              </option>
            </datalist>
          </CInputGroup>


          <div class="mb-3">
            <CFormLabel class="fw-semibold">
              <i class="bi bi-folder-plus me-2"></i>
              DETALLE DEL {{ modal.label }}
              <span class="text-danger">*</span>
            </CFormLabel>

            <CFormTextarea v-model="tramite.detalle" placeholder="Describe detalladamente el motivo ...." rows="4"
              required maxlength="500" />
            <div class="d-flex justify-content-between mt-2">
              <small class="text-body-secondary">
                Especifica el motivo de la creacion {{ modal.place }}.
              </small>
              <small class="text-body-secondary">
                {{ tramite.detalle?.length || 0 }}/500
              </small>
            </div>
          </div>
        </CModalBody>
        <CModalFooter>
          <CButton @click="clickModalTramite(false)" color="danger" class="text-white" size="sm">
            <CIcon icon="cil-x" class="me-2" />Cancelar
          </CButton>

          <CButton type="submit" class="text-white" color="success" size="sm" :disabled="!tramite.detalle?.trim()">
            <CIcon icon="cil-check-alt" class="me-2" />
            <span>Aceptar</span>
          </CButton>
        </CModalFooter>
      </CForm>
    </CModal>
    <!-- End Modal Tramite-->

  </CRow>
</template>

<script setup>
// ============================================================================
// 1. IMPORTACIONES
// ============================================================================

import { onMounted, onUnmounted, ref, reactive, watch } from 'vue'
import { useBreadcrumb } from '@/composables/useBreadcrumb'
import { useAlert } from '@/composables/useAlert'
import { useEntidad } from '@/composables/useEntidad'
import { useTramite } from '@/composables/useTramite'
import { useRouter } from 'vue-router'
import 'bootstrap-icons/font/bootstrap-icons.css'

// ============================================================================
// 2. INICIALIZACIÓN DE STORES, COMPOSABLES Y ROUTER
// ============================================================================
const { setActions, clearActions } = useBreadcrumb()
const { getEntidadUse, agregarEntidadUse, listaEntidad } = useEntidad()
const { listaTramite, getListaTramiteUse, agregarCarpetaUse, agregarTramiteUse } = useTramite()
const { dataLoading, close } = useAlert()
const router = useRouter()

// ============================================================================
// 3. DATOS DEL USUARIO AUTENTICADO
// ============================================================================


// ============================================================================
// 4. DECLARACIONES DE VARIABLES
// ============================================================================
const modalAgregar = ref(false)
const caracteres = ref(0)
const modalTramite = ref(false)
const tipo = ref('')
const datosValidos = ref(false)
const listaEstructura = ref([])
const modal = reactive({
  titulo: '',
  label: '',
  detalle: '',
  place: ''
})

const datos = reactive({
  nombre: '',
  sigla: '',
  tipo: ''
})

const tramite = reactive({
  idEntidad: 0,
  idTramite: 0,
  nombre: '',
  tipo: '',
  detalle: '',
  token: '',
  titulo: ''
})

// ============================================================================
// 5. FUNCIONES DE NAVEGACIÓN
// ============================================================================

const agregarEntidad = async () => {
  clickModalAgregar(false)
  const resultUse = await agregarEntidadUse(datos)
  if (resultUse) {
    location.reload()
  }
}

const agregarTramite = async () => {
  clickModalTramite(false)
  const resultUse = ref(null)
  if (modal.label === 'TRAMITE') {
    tramite.tipo = 'TRAMITE'
    resultUse.value = await agregarTramiteUse(tramite)
  } else {
    tramite.tipo = modal.label
    resultUse.value = await agregarCarpetaUse(tramite)
  }

  if (resultUse.value) {
    location.reload()
  }
}

const clickModalAgregar = (value) => {
  modalAgregar.value = value
}

const clickModalTramite = (value, item, tipo) => {
  let titulo = ''
  if (value) {

    if (tipo === 'TRAMITE') {
      titulo = item.tipo === 'UNIDAD' ? item.nombre : item.tipo + ' DE ' + item.nombre
      modal.titulo = tipo + ' PARA LA ' + titulo
      modal.label = tipo
      modal.place = 'del tramite ...'
      tramite.idEntidad = item.idEntidad
      tramite.idTramite = 0
      tramite.token = item.token
      tramite.titulo = modal.titulo
    }
    if (tipo === 'CARPETA') {
      titulo = item.nombre
      modal.titulo = tipo + ' PARA EL TRAMITE DE ' + titulo
      modal.label = tipo
      modal.place = 'de la carpeta ...'
      tramite.idEntidad = item.idEntidad
      tramite.idTramite = item.idTramite
      tramite.token = item.token
      tramite.titulo = modal.titulo
    }
    if (tipo === 'SECCION') {
      titulo = item.nombre
      modal.titulo = tipo + ' PARA LA CARPETA DE ' + titulo
      modal.label = tipo
      modal.place = 'la seccion ...'
      tramite.idEntidad = item.idEntidad
      tramite.idTramite = item.idTramite
      tramite.token = item.token
      tramite.titulo = modal.titulo
    }

  }
  modalTramite.value = value
}

const agregar = () => {
  clickModalAgregar(true)
}

const volver = () => {
  getVolver()
}

const getVolver = () => {
  router.push({ name: 'Dashboard' })
}
const getAction = () => {
  setActions([
    {
      visible: true,
      label: 'Agregar',
      icon: 'cil-plus',
      color: 'success',
      variant: 'ghost',
      disabled: false,
      onClick: agregar
    },
    {
      visible: true,
      label: 'Volver',
      icon: 'cil-account-logout',
      color: 'secondary',
      variant: 'ghost',
      disabled: false,
      onClick: volver
    }
  ])
}

// ============================================================================
// 6. CICLO DE VIDA DEL COMPONENTE
// ============================================================================
onMounted(async () => {
  dataLoading()
  try {
    await getEntidadUse()
    await getListaTramiteUse()
  } finally {
    await close()
  }
  getAction()
})
onUnmounted(() => {
  clearActions()
})
// ============================================================================
// 7. CONFIGURACIÓN VISUAL
// ============================================================================
</script>