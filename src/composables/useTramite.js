import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'

import { useAlert } from '@/composables/useAlert'
const { confirm, error, success } = useAlert()

import { getListaTramiteService, agregarCarpetaService, agregarTramiteService } from '@/services/tramiteService'

export const useTramite = () => {
  const loadingTramite = ref(false)
  const errorTramite = ref(null)
  const tramite = reactive({})
  const listaTramite = ref([])
  const router = useRouter()
  const estado = reactive([])

  const agregarTramiteUse = async (value) => {
    loadingTramite.value = true
    errorTramite.value = null
    const request = {
      "idEntidad": value.idEntidad,
      "nombre": value.nombre,
      "detalle": value.detalle,
      "token": value.token
    }
    const resultAlert = await confirm('Agregar Tramite', 'Desea agregar el Tramite ' + value.titulo + ' ??', '')
    if (resultAlert.isConfirmed) {
      try {
        const resultService = await agregarTramiteService(request)
        if (resultService.status == 201) {
          await success('Well Done !!', 'Tramite agregado con exito.')
          return true
        } else {
          await error('Error !!!', 'Datos Inconsistentes', 'Revice e intente nuevamente')
          return false
        }
      } catch (errr) {
        errorTramite.value = errr
        await error('Error !!!', 'Servicio No disponible', errr)
        return false
      } finally {
        loadingTramite.value = false
      }
    } else {
      await error('Error !!!!!', 'Datos Cancelados', '')
      return false
    }
  }

  const agregarCarpetaUse = async (value) => {
    loadingTramite.value = true
    errorTramite.value = null
    const request = {
      "idEntidad": value.idEntidad,
      "idTramite": value.idTramite,
      "nombre": value.nombre,
      "tipo": value.tipo,
      "detalle": value.detalle,
      "token": value.token
    }
    const resultAlert = await confirm('Agregar ' + value.tipo, 'Desea agregar el ' + value.tipo + ' ' + value.titulo + ' ??', '')
    if (resultAlert.isConfirmed) {
      try {
        const resultService = await agregarCarpetaService(request)
        if (resultService.status == 201) {
          await success('Well Done !!', value.tipo + ' agregado con exito.')
          return true
        } else {
          await error('Error !!!', 'Datos Inconsistentes', 'Revice e intente nuevamente')
          return false
        }
      } catch (errr) {
        errorTramite.value = errr
        await error('Error !!!', 'Servicio No disponible', errr)
        return false
      } finally {
        loadingTramite.value = false
      }
    } else {
      await error('Error !!!!!', 'Datos Cancelados', '')
      return false
    }
  }
  const getListaTramiteUse = async() => {
    loadingTramite.value = true
    errorTramite.value = null
    listaTramite.value = []
    try {
      const { data } = await getListaTramiteService()
      listaTramite.value = data.map(item => ({
        idTramite: item.idTramite,
        nombre: item.nombre,
        token: item.token
      }))
    } catch (errr) {
      errorTramite.value = errr
      throw errr
    } finally {
      loadingTramite.value = false
    }
  }


  return {
    agregarTramiteUse,
    agregarCarpetaUse,
    getListaTramiteUse,
    listaTramite,
    loadingTramite,
    errorTramite,
  }
}