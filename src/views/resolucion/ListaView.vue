<template>
  <CRow>
    <!-- ================================================================================ -->
    <!-- Tabla de Usuarios                                                         -->
    <!-- ================================================================================ -->
    <CCol :xs="12">
      <CCard>
        <!-- Cabecera de la lista  -->
        <CCardHeader class="headercolor justify-content-between align-items-center">
          <CRow>
            <CCol :xs="12" :sm="9" :md="9" :lg="9">
              <CIcon icon="cil-list" size="lg" class="me-2 text-light" />
              <label class="mb-0 fs-6 text-white">RESOLUCIÓNES HONORABLE CONSEJO FACULTATIVO</label>
            </CCol>
            <CCol :xs="12" :sm="3" :md="3" :lg="3" class="text-end">
              <CInputGroup size="sm">
                <CInputGroupText class="headercolor" as="label">
                  <i class="bi bi-calendar-event me-2"></i>Gestion :
                </CInputGroupText>
                <select class="form-select" v-model="gestion">
                  <option v-for="n in total" :key="n" :value="inicio + n - 1">
                    {{ inicio + n - 1 }}
                  </option>
                </select>
              </CInputGroup>

            </CCol>
          </CRow>
        </CCardHeader>
        <!-- Cuerpo de la lista -->
        <CCardBody>
          <CRow class="table-responsive">
            <DataTable :data="listaResolucion" :columns="columns" class="table table-striped" :options="tableOptions">

              <template #column-imagen="{ cellData }">
                <img :src="cellData" class="img-fluid " alt="...">
              </template>

              <template #column-datos="{ cellData }">
                <span>{{ cellData.resolucion }}</span>
                <div class="small text-body-secondary text-nowrap">
                  <span><strong>Hoja de Ruta : </strong>{{ cellData.hojaRuta }}</span><br>
                  <span><strong> La paz, </strong>{{ cellData.fechaLiteral }}</span><br>
                  <span><strong> {{ cellData.tipo }} </strong> de {{ cellData.entidad }}</span>
                </div>
              </template>

              <!-- Estado del usuario -->
              <template #column-detalle="{ cellData }">
                <span class="small">{{ cellData.detalle }}</span><br>
                <div class="small text-body-secondary text-nowrap">
                  <span><strong>{{ cellData.tramite }}</strong></span><br>
                  <span><strong>Archibo : {{ cellData.fisico }}</strong></span><br>
                </div>
              </template>

              <!-- Acciones y eventos para el Usuario -->
              <template #column-acciones="{ cellData }">
                <CButtonGroup role="group" size="sm">
                  <CButton color="secondary" variant="ghost" @click="getDetalle(cellData.token)">
                    <i class="bi bi-clipboard me-2"></i>
                    <span class="d-none d-md-inline">Detalle</span>
                  </CButton>
                </CButtonGroup>
              </template>

            </DataTable>
          </CRow>
        </CCardBody>
      </CCard>
    </CCol>
  </CRow>
  <br>

  <!-- Modal  Documento-->
  <CModal :visible="modalDocumento" alignment="center" size="xl" backdrop="static" @close="clickModalDocumento(false)">
    <CForm @submit.prevent="agregarResolucion">
      <CModalHeader class="headercolor" dismiss @close="clickModalDocumento(false)">
        <CModalTitle class="d-flex align-items-center">
          <i class="bi bi-file-earmark-code-fill me-2"></i>Registrar Resolucion
        </CModalTitle>
      </CModalHeader>
      <CModalBody>
        <CRow>
          <CCol :xs="12" :sm="4" :md="4" :lg="4" class="text-center">
            <img :src="imagen" class="img-fluid rounded shadow-sm" style="max-height: 300px; object-fit: cover;"
              alt="Vista previa" />

            <hr>
            <CFormTextarea label="" v-model="resolucion.detalle" rows="10" required>
            </CFormTextarea>
            <div class="d-flex justify-content-between mt-2">
              <small class="text-body-secondary">
              </small>
              <small class="text-body-secondary">
                {{ resolucion.detalle?.length || 0 }}
              </small>
            </div>

          </CCol>

          <CCol :xs="12" :sm="8" :md="8" :lg="8">
            <CInputGroup size="sm" class="mb-3">
              <CInputGroupText as="label" class="headercolor">
                <i class="bi bi-bookmark-plus me-2"></i>No. Resolucion :
              </CInputGroupText>
              <CFormInput type="text" v-model="resolucion.numeroRes" required />
              <CInputGroupText as="label" class="headercolor">
                <i class="bi bi-calendar-date me-2"></i>Fecha :
              </CInputGroupText>
              <CFormInput type="date" v-model="resolucion.fecha" required />
            </CInputGroup>

            <CInputGroup size="sm" class="mb-3">
              <CInputGroupText as="label" class="headercolor">
                <i class="bi bi-signpost-2 me-2"></i>Hoja de Ruta :
              </CInputGroupText>
              <CFormInput type="text" v-model="resolucion.prefijo" placeholder="FDCP, VC ...." required />
              <CFormInput type="text" v-model="resolucion.numeroHoja" required />
            </CInputGroup>

            <CInputGroup size="sm" class="mb-3">
              <CInputGroupText as="label" class="headercolor">
                <i class="bi bi-building-add me-2"></i>Entidad :
              </CInputGroupText>
              <CFormSelect v-model="resolucion.entidad" required>
                <option :value="null">Seleccionar Unidad Academica</option>
                <option v-for="value in listaEntidad" :key="value.idEntidad" :value="value.nombre">{{ value.nombre }}
                </option>
              </CFormSelect>
            </CInputGroup>

            <CInputGroup v-if="listaTramites.length > 0" size="sm" class="mb-3">
              <CInputGroupText as="label" class="headercolor">
                <i class="bi bi-archive me-2"></i>Tramite :
              </CInputGroupText>
              <CFormSelect v-model="resolucion.tramite">
                <option :value="null">Seleccionar Tramite</option>
                <option v-for="(tramite, index) in listaTramites" :key="index" :value="tramite.nombre">{{ tramite.nombre
                }}</option>
              </CFormSelect>

              <CInputGroupText v-if="listaCarpetas.length > 0" as="label" class="headercolor">
                <i class="bi bi-folder me-2"></i>Carpeta :
              </CInputGroupText>
              <CFormSelect v-if="listaCarpetas.length > 0" v-model="resolucion.carpeta">
                <option :value="null">Seleccionar Carpeta</option>
                <option v-for="(carpeta, index) in listaCarpetas" :key="index" :value="carpeta.nombre">{{ carpeta.nombre
                }}</option>
              </CFormSelect>

              <CInputGroupText v-if="listaSeccion.length > 0" as="label" class="headercolor">
                <i class="bi bi-tags me-2"></i>Seccion :
              </CInputGroupText>
              <CFormSelect v-if="listaSeccion.length > 0" v-model="resolucion.seccion">
                <option :value="null">Seleccionar Seccion</option>
                <option v-for="(seccion, index) in listaSeccion" :key="index" :value="seccion.nombre">{{ seccion.nombre
                }}</option>
              </CFormSelect>
            </CInputGroup>

            <CFormTextarea label="Descripcion : " v-model="resolucion.descripcion" rows="4" maxlength="550" required>
            </CFormTextarea>
            <div class="d-flex justify-content-between mt-2">
              <small class="text-body-secondary">
              </small>
              <small class="text-body-secondary">
                {{ resolucion.descripcion?.length || 0 }}/550
              </small>
            </div>

            <CFormTextarea label="Descriptor : " v-model="resolucion.descriptor" rows="2" maxlength="150" required>
            </CFormTextarea>
            <div class="d-flex justify-content-between mt-2">
              <small class="text-body-secondary">
              </small>
              <small class="text-body-secondary">
                {{ resolucion.descriptor?.length || 0 }}/150
              </small>
            </div>
            <hr>

            <CInputGroup size="sm" class="mb-3">
              <CInputGroupText as="label" class="headercolor">
                <i class="bi bi-geo-alt-fill me-2"></i>Archivo Fisico :
              </CInputGroupText>
              <CFormInput type="text" v-model="resolucion.fisico" placeholder="Lugar Fisico Archivado " required />
            </CInputGroup>

          </CCol>

        </CRow>
      </CModalBody>

      <CModalFooter>
        <CButton @click="clickModalDocumento(false)" color="danger" class="text-white" size="sm">
          <CIcon icon="cil-x" class="me-2" />Cancelar
        </CButton>

        <CButton type="submit" class="text-white" color="success" size="sm">
          <CIcon icon="cil-check-alt" class="me-2" />
          Registrar
        </CButton>
      </CModalFooter>
    </CForm>

  </CModal>
  <!-- End Modal  Documento-->

  <!-- ==================================================================== -->
  <!-- Modal para seleccionar y subir documento PDF                         -->
  <!-- ==================================================================== -->
  <CModal size="lg" backdrop="static" alignment="center" :visible="modalFile" @close="clickModalFile(false)">
    <CForm @submit.prevent="uploadDocument" enctype="multipart/form-data">
      <!-- Encabezado -->
      <CModalHeader class="headercolor text-white py-3">
        <CModalTitle class="d-flex align-items-center">
          <i class="bi bi-cloud-upload me-2 text-light"></i>
          <span class="fs-6">SUBIR RESOLUCIÓN</span>
        </CModalTitle>
      </CModalHeader>

      <CModalBody class="p-3">

        <div class="mb-3">
          <label for="filedoc" class="form-label fw-semibold text-body-secondary">
            Seleccione el documento (.pdf):
          </label>
          <CInputGroup>
            <CInputGroupText as="label" class="headercolor text-white" for="filedoc">
              <i class="bi bi-file-earmark-pdf"></i>
            </CInputGroupText>
            <CFormInput type="file" ref="fileInput" id="filedoc" accept="application/pdf" @change="selectFile"
              :valid="fileValid" :disabled="uploading" required />

            <CInputGroupText v-if="fileValid" class="bg-success-subtle">
              <CIcon icon="cil-check-alt" class="text-success" />
            </CInputGroupText>
          </CInputGroup>
        </div>

        <div v-if="fileValid">
          <CCard class="shadow-sm mb-3">
            <!-- Barra de herramientas -->
            <CCardHeader class="py-2 px-3">
              <CRow class="align-items-center g-2">
                <!-- Información -->
                <CCol>
                  <div class="d-flex align-items-center gap-2">
                    <i class="bi bi-file-pdf text-danger fs-4"></i>
                    <div>
                      <div class="fw-semibold small">
                        Vista previa del documento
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
                    <CButton color="secondary" variant="ghost" size="sm" :disabled="isLoading || page <= 1"
                      @click="page--" title="Página anterior">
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

            <!-- Contenido del visor -->
            <CCardBody class="p-0 position-relative">
              <!-- Indicador de carga -->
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
          </CCard>
        </div>

        <CCard v-if="uploading" class="mb-3 shadow-sm">
          <CCardBody class="p-3">
            <div class="d-flex justify-content-between align-items-center mb-2">
              <div class="d-flex align-items-center gap-2">
                <CSpinner size="sm" color="primary" />
                <span class="small fw-semibold text-body-secondary">
                  {{ uploadProgress < 100 ? 'Subiendo documento...' : 'Procesando documento...' }} </span>
              </div>
              <span class="small fw-semibold">
                {{ uploadProgress }}%
              </span>
            </div>
            <CProgress :height="10" class="rounded-pill">
              <CProgressBar :value="uploadProgress" :color="uploadProgress === 100 ? 'success' : 'primary'"
                variant="striped" animated />
            </CProgress>
          </CCardBody>
        </CCard>

        <CAlert v-if="errorMsg" color="danger" class="d-flex align-items-start shadow-sm border-0 mb-0">
          <CIcon icon="cil-x-circle" size="xl" class="me-3 mt-1 flex-shrink-0" />
          <div>
            <h5 class="alert-heading fw-bold fs-6 mb-1">
              ¡Atención!
            </h5>
            <p class="mb-1 small">
              No se pudo cargar el documento.
            </p>
            <hr class="my-2" />
            <span class="small font-monospace">
              {{ errorMsg }}
            </span>
          </div>
        </CAlert>
      </CModalBody>

      <CModalFooter>
        <CButton @click="clickModalFile(false)" color="danger" class="text-white" size="sm" :disabled="uploading">
          <CIcon icon="cil-x" class="me-2" />
          Cancelar
        </CButton>

        <CButton type="submit" color="success" class="text-white" size="sm"
          :disabled="!fileValid || isLoading || uploading">
          <i class="bi bi-cloud-upload me-2"></i>
          <span v-if="uploading">Subiendo...</span>
          <span v-else>Subir</span>
        </CButton>

      </CModalFooter>

    </CForm>
  </CModal>
  <!-- ==================================================================== -->
  <!-- Fin Modal                                                           -->
  <!-- ==================================================================== -->


</template>

<script setup>
// ============================================================================
// 1. IMPORTACIONES
// ============================================================================
import { onMounted, onUnmounted, ref, reactive, computed, watch } from 'vue'
import DataTable from 'datatables.net-vue3'
import DataTablesCore from 'datatables.net-bs5'
import { useAuthStore } from '@/stores/authStores'
import { useBreadcrumb } from '@/composables/useBreadcrumb'
import { useRouter } from 'vue-router'
import { useAlert } from '@/composables/useAlert'
import { useEntidad } from '@/composables/useEntidad'
import { useResolucion } from '@/composables/useResolucion'
import VuePdfEmbed from 'vue-pdf-embed'
import { uploadFile } from '@/services/uploadService'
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
const { getEntidadUse, agregarEntidadUse, listaEntidad } = useEntidad()
const { getListaResolucionGestionUse, agregarResolucionUse, listaResolucion } = useResolucion()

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
const lista = ref([])
const gestion = ref(new Date().getFullYear())
const inicio = ref(2024)
const total = (Number(gestion.value) - 2024) + 1
const modalFile = ref(false)
const modalDocumento = ref(false)
const fileValid = ref(false)
const archivo = ref(null)
const archivoUrl = ref('')
const escala = ref(0.2)
const uploading = ref(false)
const uploadProgress = ref(0)
const errorMsg = ref(null)
const page = ref(1)
const showAllPages = ref(true)
const isLoading = ref(true)
const pageCount = ref(0)
const imagen = ref('')
const nombrePdf = ref('')


const columns = [
  { data: 'idResolucion', title: 'ID', width: '10%' },
  { data: 'imagen', title: '', name: "imagen", width: '10%' },
  { data: 'datos', title: 'Resolucion', name: 'datos' },
  { data: 'detalle', title: 'Detalle', name: 'detalle', width: '60%' },
  {
    data: 'acciones',
    title: 'Acciones',
    orderable: false,
    searchable: false,
    name: 'acciones',
    width: '25%'
  }
]
const tableOptions = {
  responsive: true,
  order: [[0, 'desc']],
  language: {
    search: 'Buscar:',
    lengthMenu: 'Mostrar _MENU_ registros'
  }
}

const resolucion = reactive({
  numeroRes: 0,
  numeroHoja: 0,
  prefijo: '',
  descripcion: '',
  descriptor: '',
  archivo: '',
  entidad: '',
  fecha: '',
  tramite: '',
  carpeta: '',
  seccion: '',
  idCarpeta: 0,
  idEntidad: 0,
  fisico: '',
  detalle: ''
})

// ============================================================================
// 5. FUNCIONES DE NAVEGACIÓN
// ============================================================================

const agregarResolucion = async () => {
  resolucion.archivo = nombrePdf.value
  resolucion.idCarpeta = idCarpetaSeleccionada.value
  clickModalDocumento(false)
  const resultUse = await agregarResolucionUse(resolucion)
  if (resultUse) {
    location.reload()
  }
}

const handleDocumentRender = () => {
  isLoading.value = false
}

const handleDocumentLoad = (pdf) => {
  pageCount.value = pdf.numPages
  page.value = 1
  isLoading.value = false
}

const selectFile = (e) => {
  const file = e.target.files[0]
  if (!file) return

  isLoading.value = true
  page.value = 1
  pageCount.value = 0
  escala.value = 1
  errorMsg.value = ''

  archivo.value = file
  fileValid.value = true
  archivoUrl.value = URL.createObjectURL(file)
}

const clickModalFile = (value) => {
  if (!value) {
    archivoUrl.value = ''
    fileValid.value = false
    isLoading.value = true
    pageCount.value = 0
    page.value = 0
    errorMsg.value = null
  }
  modalFile.value = value
}

const getDetalle = (value) => {
  router.push({
    name: 'DetalleSaf',
    params: { idResolucion: value }
  })
}

const clickModalDocumento = (value) => {
  modalDocumento.value = value
}

const volver = () => {
  getVolver()
}

const getVolver = () => {
  router.push({ name: 'Dashboard' })
}

const agregar = () => {
  clickModalFile(true)
}

const uploadDocument = async () => {
  if (!archivo.value) return

  uploading.value = true
  uploadProgress.value = 0
  errorMsg.value = null

  try {
    await uploadFile({
      file: archivo.value,
      onProgress: (progress) => {
        uploadProgress.value = progress
      },

      onSuccess: async (data) => {
        try {
          clickModalFile(false)
          imagen.value = img800 + data.baseName + '.jpg'
          nombrePdf.value = data.baseName
          resolucion.detalle = data.textoPrimeraPagina
          clickModalDocumento(true)
        } catch (err) {
          errorMsg.value = 'Error al subir archivo: ' + err
          await error(errorMsg.value)
        }
      },
      onError: async (err) => {
        errorMsg.value = 'Error al subir archivo'
        await error(errorMsg.value + err)
      }
    })

  } catch (err) {
    errorMsg.value = 'Error al subir archivo: ' + err
    await error(errorMsg.value)
  } finally {
    uploading.value = false
  }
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

const listaTramites = computed(() => {
  // en lista entidad buscamos los tramites y retornamos una lista de tramites 
  resolucion.tramite = ''
  const entidad = listaEntidad.value.find(
    e => e.nombre === resolucion.entidad
  )
  return entidad?.tramites ?? []

})

const listaCarpetas = computed(() => {
  // en lista de tramites buscamos las carpetas y retornamos una lista de carpetas
  resolucion.carpeta = ''
  const tramite = listaTramites.value.find(
    e => e.nombre === resolucion.tramite
  )
  return tramite?.carpetas ?? []

})

const listaSeccion = computed(() => {
  resolucion.seccion = ''
  const carpeta = listaCarpetas.value.find(
    e => e.nombre === resolucion.carpeta
  )
  return carpeta?.carpetas ?? []

})

const idCarpetaSeleccionada = computed(() => {

  // Buscamos el trámite seleccionado
  const tramite = listaTramites.value.find(
    t => t.nombre === resolucion.tramite
  )

  if (!tramite) return null

  // Si no tiene carpetas hijas, el ID está en el trámite
  resolucion.idEntidad = tramite.idEntidad
  if (!tramite.carpetas || tramite.carpetas.length === 0) {
    return tramite.idCarpeta
  }

  // Buscamos la carpeta seleccionada
  const carpeta = tramite.carpetas.find(
    c => c.nombre === resolucion.carpeta
  )

  if (!carpeta) return null

  // Si la carpeta no tiene más niveles, retornamos su ID
  if (!carpeta.carpetas || carpeta.carpetas.length === 0) {
    return carpeta.idCarpeta
  }

  // Si tiene otro nivel, buscamos la sección seleccionada
  const seccion = carpeta.carpetas.find(
    s => s.nombre === resolucion.seccion
  )
  return seccion?.idCarpeta ?? null
})

watch(gestion, async (nuevoAnio) => {
  await resolucionGestion(nuevoAnio);
})

const resolucionGestion = async (anio) => {
  dataLoading()
  try {
    await getListaResolucionGestionUse(anio)
  } finally {
    await close()
  }
}

// ============================================================================
// 6. CICLO DE VIDA DEL COMPONENTE
// ============================================================================
onMounted(async () => {

  resolucionGestion(gestion.value)
  await getEntidadUse()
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
  height: 400px;
  overflow-y: auto;
  /* Añade scroll vertical si el PDF es más grande */
  border: 1px solid #ccc;
  /* Opcional: para delimitar la vista previa */
}
</style>