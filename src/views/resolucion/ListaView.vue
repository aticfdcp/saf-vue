<template>
  <CRow>
    <!-- ================================================================================ -->
    <!-- Tabla de Usuarios                                                         -->
    <!-- ================================================================================ -->
    <CCol :xs="12">
      <CCard>
        <!-- Cabecera de la lista  -->
        <CCardHeader class="headercolor justify-content-between align-items-center">
          <CIcon icon="cil-list" size="lg" class="me-2 text-light" />
          <label class="mb-0 fs-6 text-white">Resoluciones</label>
        </CCardHeader>
        <!-- Cuerpo de la lista -->
        <CCardBody>
          <CRow class="table-responsive">
            <DataTable :data="lista" :columns="columns" class="table table-striped"
              :options="{ responsive: true, language: { search: 'Buscar:', lengthMenu: 'Mostrar _MENU_ registros' } }">

              <template #column-imagen="{ cellData }">
                <CAvatar size="xl" :src="cellData.foto" :status="cellData.estado" />
              </template>

              <template #column-datos="{ cellData }">
                <div class="d-flex flex-column">
                  <span class="fw-bold text-dark mb-1">
                    {{ cellData.nombre }} {{ cellData.apellido }}
                  </span>
                  <div class="text-muted small d-flex align-items-center gap-2">
                    <span><i class="bi bi-envelope me-2"></i>{{ cellData.email }}</span>
                    <span>•</span>
                    <span><i class="bi bi-phone me-2"></i>{{ cellData.celular }}</span>
                  </div>
                  <span class="badge bg-light text-secondary border mt-1 align-self-start" style="font-size: 0.75rem;">
                    {{ info.idp }}: {{ cellData.idp }}
                  </span>
                </div>
              </template>

              <!-- Estado del usuario -->
              <template #column-estado="{ cellData }">
                <CChip :color="cellData ? 'success' : 'danger'">
                  <i :class="cellData ? 'bi bi-check-circle text-success' : 'bi bi-x-circle text-danger'"></i>{{
                    cellData ?
                      'Activo' : 'Inactivo' }}
                </CChip>
              </template>

              <!-- Acciones y eventos para el Usuario -->
              <template #column-acciones="{ cellData }">
                <CButtonGroup role="group" size="sm">
                  <CButton color="secondary" variant="ghost" @click="getPerfil(cellData)">
                    <i class="bi bi-person"></i>
                    <span class="d-none d-md-inline"> Perfil</span>
                  </CButton>

                  <CButton color="secondary" variant="ghost" @click="getSolicitud(cellData)">
                    <i class="bi bi-file-earmark"></i>
                    <span class="d-none d-md-inline"> Solicitudes</span>
                  </CButton>

                  <CButton color="secondary" variant="ghost" @click="getRendicion(cellData)">
                    <i class="bi bi-file-earmark-text"></i>
                    <span class="d-none d-md-inline"> Rendiciones</span>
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
</template>

<script setup>
// ============================================================================
// 1. IMPORTACIONES
// ============================================================================
import { onMounted, onUnmounted, ref } from 'vue'
import DataTable from 'datatables.net-vue3'
import DataTablesCore from 'datatables.net-bs5'
import { useAuthStore } from '@/stores/authStores'
import { useBreadcrumb } from '@/composables/useBreadcrumb'
import { useRouter } from 'vue-router'
//import { useUsuario } from '@/composables/useUsuario'
import { useAlert } from '@/composables/useAlert'
import 'datatables.net-bs5/css/dataTables.bootstrap5.css'
import 'bootstrap-icons/font/bootstrap-icons.css'

// ============================================================================
// 2. INICIALIZACIÓN DE STORES, COMPOSABLES Y ROUTER
// ============================================================================
const { setActions, clearActions } = useBreadcrumb()
//const { listaUsuario, findAllResponseUse } = useUsuario()
const { dataLoading, close } = useAlert()
const auth = useAuthStore()
const router = useRouter()
DataTable.use(DataTablesCore)

// ============================================================================
// 3. DATOS DEL USUARIO AUTENTICADO
// ============================================================================
const info = ref(auth.info)

// ============================================================================
// 4. DECLARACIONES DE VARIABLES
// ============================================================================
const lista = ref([])

const columns = [
  { data: 'id', title: 'ID', width: '10%' },
  { data: 'imagen', title: '', name: "imagen" },
  { data: 'datos', title: 'Datos Personales', name: 'datos' },
  { data: 'estado', title: 'Estado', name: 'estado', width: '10%' },
  {
    data: 'acciones',
    title: 'Acciones',
    orderable: false,
    searchable: false,
    name: 'acciones',
    width: '25%'
  }
]

// ============================================================================
// 5. FUNCIONES DE NAVEGACIÓN
// ============================================================================

const volver = () => {
  getVolver()
}

const getVolver = () => {
  router.push({ name: 'Dashboard' })
}

const getPerfil = (value) => {
  router.push({
    name: 'PerfilUsuario',
    params: { idUsuario: value }
  })
}

const getSolicitud = (value) => {
  router.push({
    name: 'GESTIONSRF',
    params: { idUsuario: value }
  })
}

const getRendicion = (value) => {
  router.push({
    name: 'GESTIONRDG',
    params: { idUsuario: value }
  })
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
      onClick: volver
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
    //await findAllResponseUse('TODOS')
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
<style>
</style>