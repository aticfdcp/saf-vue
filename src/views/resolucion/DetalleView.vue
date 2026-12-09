<template>
  <CRow>
    <CCol :xs="0" :sm="1" :md="1" :lg="1" class="align-self-start">
    </CCol>

    <CCol :xs="12" :sm="10" :md="10" :lg="10" class="align-self-center">
      <CCard>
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

            <!-- Controles -->
            <CCol xs="auto">
              <div class="d-flex align-items-center gap-1">
                <!-- Página anterior -->
                <CButton color="secondary" variant="ghost" size="sm" :disabled="isLoading || page <= 1" @click="page--"
                  title="Página anterior">
                  <i class="bi bi-chevron-left"></i>
                </CButton>

                <!-- Número de página -->
                <span class="small text-body-secondary px-1">
                  {{ page }} / {{ pageCount }}
                </span>

                <!-- Página siguiente -->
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
        <CCardFooter>

        </CCardFooter>
      </CCard>
    </CCol>

    <CCol :xs="0" :sm="1" :md="1" :lg="1" class="align-self-end">
    </CCol>
  </CRow>
  <br>

  <!--Canvas Detalle de Resolucion-->
  <COffcanvas placement="end" :visible="canvaApr" @hide="clickCanvaApr(false)">
    <COffcanvasHeader>
      <COffcanvasTitle>Detalle</COffcanvasTitle>
      <CCloseButton class="text-reset" @click="clickCanvaApr(false)" />
    </COffcanvasHeader>
    <COffcanvasBody>
      <span>{{ resolucion?.resolucion }}</span>
      <div class="small text-body-secondary text-nowrap">
        <span><strong>Hoja de Ruta : </strong>{{ resolucion?.hojaRuta }}</span><br>
        <span><strong> La paz, </strong>{{ resolucion?.fechaLiteral }}</span><br>
        <span><strong> {{ resolucion?.tipo }} </strong> de {{ resolucion?.entidad }}</span><br>
        
      </div>
    </COffcanvasBody>
  </COffcanvas>
  <!--End Canvas Lista de Aprobadores-->
</template>

<script setup>

const detalle = defineProps({
  idResolucion: {
    type: String,
    required: true
  }
})
// ============================================================================
// 1. IMPORTACIONES
// ============================================================================
import { onMounted, onUnmounted, ref } from 'vue'
import DataTable from 'datatables.net-vue3'
import DataTablesCore from 'datatables.net-bs5'
import { useAuthStore } from '@/stores/authStores'
import { useBreadcrumb } from '@/composables/useBreadcrumb'
import { useRouter } from 'vue-router'
import { useAlert } from '@/composables/useAlert'
import { useResolucion } from '@/composables/useResolucion'
import VuePdfEmbed from 'vue-pdf-embed'
import { API_FILE_IMG100, API_FILE_IMG800 } from "@/env"

import 'datatables.net-bs5/css/dataTables.bootstrap5.css'
import 'bootstrap-icons/font/bootstrap-icons.css'

import 'vue-pdf-embed/dist/styles/annotationLayer.css'
import 'vue-pdf-embed/dist/styles/textLayer.css'

// ============================================================================
// 2. INICIALIZACIÓN DE STORES, COMPOSABLES Y ROUTER
// ============================================================================
const { setActions, clearActions } = useBreadcrumb()
const { error, confirm, preguntar, dataLoading, close } = useAlert()
const { resolucion, getResolucionUse } = useResolucion()

const auth = useAuthStore()
const router = useRouter()
DataTable.use(DataTablesCore)
const img100 = API_FILE_IMG100
const img800 = API_FILE_IMG800

// ============================================================================
// 3. DATOS DEL USUARIO AUTENTICADO
// ============================================================================
const info = ref(auth.info)

// ============================================================================
// 4. DECLARACIONES DE VARIABLES
// ============================================================================
const canvaApr = ref(false)
const gestion = ref(new Date().getFullYear())
const inicio = ref(2024)
const total = (Number(gestion.value) - 2024) + 1
const modalFile = ref(false)
const modalDocumento = ref(false)
const fileValid = ref(false)
const archivo = ref(null)
const archivoUrl = ref('')
const escala = ref(1.0)
const uploading = ref(false)
const uploadProgress = ref(0)
const errorMsg = ref(null)
const page = ref(1)
const showAllPages = ref(true)
const isLoading = ref(true)
const pageCount = ref(0)
const imagen = ref('')
const nombrePdf = ref('')

// ============================================================================
// 5. FUNCIONES DE NAVEGACIÓN
// ============================================================================

const handleDocumentRender = () => {
  isLoading.value = false
}

const handleDocumentLoad = (pdf) => {
  pageCount.value = pdf.numPages
  page.value = 1
  isLoading.value = false
}

const volver = () => {
  getVolver()
}

const getVolver = () => {
  router.push({ name: 'Resoluciones' })
}

const clickCanvaApr = (value) => {
  canvaApr.value = value
}
const canva = () => {
  clickCanvaApr(true)
}

const getAction = () => {
  setActions([
    {
      visible: true,
      label: 'Detalle',
      icon: 'cil-file',
      color: 'success',
      variant: 'ghost',
      disabled: false,
      onClick: canva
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

const getLoadData = () => {
  archivoUrl.value = resolucion.value.archivoUrl
  console.log(resolucion.value)
}
// ============================================================================
// 6. CICLO DE VIDA DEL COMPONENTE
// ============================================================================
onMounted(async () => {
  dataLoading()
  try {
    await getResolucionUse(detalle.idResolucion)
    getLoadData()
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
<style scoped>
.pdf-preview-container {
  height: 650px;
  overflow-y: auto;
  /* Añade scroll vertical si el PDF es más grande */
  border: 1px solid #ccc;
  /* Opcional: para delimitar la vista previa */
}
</style>