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
              <div class="text-white small opacity-75">Sigla: {{ value.sigla }}</div>
            </CCol>
          </CRow>
        </CCardHeader>

        <!-- Contenido -->
        <CCardBody class="p-3">
          <CListGroup flush>
            <CListGroupItem v-for="(item, id) in listaEstructura" :key="item.codigo ?? id" class="px-0 py-3">
              <!-- Centro de costo principal -->
              <div class="d-flex align-items-start gap-2">
                <div class="text-warning pt-1">
                  <i class="bi bi-folder2-open fs-5"></i>
                </div>
                <div class="flex-grow-1">
                  <div class="fw-semibold">
                    {{ item.departamento }}
                  </div>
                  <CChip color="success" size="sm">
                    <CIcon icon="cil-check-circle" /> {{ item.codigo }}
                  </CChip>
                </div>
                <CBadge color="secondary" variant="outline">
                  {{ item.sub?.length ?? 0 }}
                  <i class="bi bi-diagram-2 ms-1"></i>
                </CBadge>
              </div>

              <!-- Subcentros -->
              <div v-if="item.sub?.length" class="ms-3 mt-3 ps-3 border-start">
                <div v-for="(sub, idsub) in item.sub" :key="sub.codigo ?? idsub" class="d-flex align-items-start gap-2">
                  {{ sub.codigo }} | <span class="small fw-medium">{{ sub.departamento }}</span>
                </div>
              </div>

            </CListGroupItem>
          </CListGroup>

          <!-- Estado vacío -->
          <div v-if="!value.costo?.length" class="text-center text-body-secondary py-4">
            <i class="bi bi-inbox fs-2 d-block mb-2"></i>
            <span class="small">No hay tramites registrados.</span>
          </div>

        </CCardBody>

        <!-- Pie -->
        <CCardFooter class="px-3 pb-3 text-end">
          <CButton color="success" size="sm" class="text-white"
            @click="clickModalTramite(true, value.nombre, value.idEntidad, value.token, value.tipo)">
            <i class="bi bi-folder-plus me-2"></i> Agregar Tamite
          </CButton>
        </CCardFooter>
      </CCard>
    </CCol>

    <!-- ================================================================ -->
    <!-- Fin de tarjetas de Centros de Costo                              -->
    <!-- ================================================================ -->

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
    <!-- Modal para Agregar Tramites                                 -->
    <!-- ==================================================================== -->
    <CModal backdrop="static" alignment="center" size="lg" :visible="modalTramite" @close="clickModalTramite(false)">
      <CForm @submit.prevent="agregarEntidad">
        <!-- Encabezado del Modal -->
        <CModalHeader class="headercolor text-white py-3">
          <CModalTitle class="d-flex align-items-center">
            <i class="bi bi-folder-plus me-2"></i>
            <span class="fs-6">AGREGAR TRAMITE PARA {{ tituloTramite }}</span>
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
          <CButton @click="clickModalTramite(false)" color="danger" class="text-white" size="sm">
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
import { useRouter } from 'vue-router'
import 'bootstrap-icons/font/bootstrap-icons.css'

// ============================================================================
// 2. INICIALIZACIÓN DE STORES, COMPOSABLES Y ROUTER
// ============================================================================
const { setActions, clearActions } = useBreadcrumb()
const { getEntidadUse, agregarEntidadUse, listaEntidad } = useEntidad()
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
const validarCodigo = ref(false)
const datosValidos = ref(false)
const listaEstructura = ref([])
const tituloTramite = ref('')
const datos = reactive({
  nombre: '',
  sigla: '',
  tipo: ''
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

const datosModal = (departamento, cod, nivel, lista) => {
  datos.departamento = departamento
  datos.cod = cod
  datos.nivel = nivel
  datos.lista = lista
  datos.nombre = ''
  datos.codigo = ''
  if (nivel === 1) {
    caracteres.value = 2
  }
  if (nivel === 2) {
    caracteres.value = 5
    datos.codigo = cod.slice(0, 3).toUpperCase()
  }

  clickModalAgregar(true)
}

const clickModalAgregar = (value) => {
  modalAgregar.value = value
}

const clickModalTramite = (value, nombre, idEntidad, token, tipo) => {
  tituloTramite.value = tipo === 'UNIDAD' ? nombre : tipo + ' DE ' + nombre
  modalTramite.value = value
}

const agregar = () => {
  clickModalAgregar(true)
}

const volver = () => {
  getVolver()
}

const getVolver = () => {
  router.push({ name: 'MenuArea' })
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