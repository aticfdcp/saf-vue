import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'

import { useAlert } from '@/composables/useAlert'
const { confirm, error, success } = useAlert()

import { getListaResolucionService, agregarResolucionService } from '@/services/resolucionService'

export const useResolucion = () => {
  const loadingResolucion = ref(false)
  const errorResolucion = ref(null)
  const tramite = reactive({})
  const listaResolucion = ref([])
  const router = useRouter()
  const estado = reactive([])

  const agregarResolucionUse = async (value) => {
    loadingResolucion.value = true
    errorResolucion.value = null
    const request = {
      "idEntidad": value.idEntidad,
      "idCarpeta": value.carpeta,
      "detalle": value.detalle,
      "descriptor": value.descriptor,
      "descripcion":value.descripcion,
      "numero":value.numero,
      "prefijo":value.prefijo,
      "hoja":value.hoja,
      "fecha":value.fecha,
      "archivo":value.archivo,
      "fisico":value.fisico
    }
    const resultAlert = await confirm('Agregar Resolucion', 'Desea agregar la Resolucion  ??', '')
    if (resultAlert.isConfirmed) {
      try {
        const resultService = await agregarResolucionService(request)
        if (resultService.status == 201) {
          await success('Well Done !!', 'Resolucion agregada con exito.')
          return true
        } else {
          await error('Error !!!', 'Datos Inconsistentes', 'Revice e intente nuevamente')
          return false
        }
      } catch (errr) {
        errorResolucion.value = errr
        await error('Error !!!', 'Servicio No disponible', errr)
        return false
      } finally {
        loadingResolucion.value = false
      }
    } else {
      await error('Error !!!!!', 'Datos Cancelados', '')
      return false
    }
  }


  const getListaResolucionUse = async() => {
    loadingResolucion.value = true
    errorResolucion.value = null
    listaResolucion.value = []
    try {
      const { data } = await getListaResolucionService()
      listaResolucion.value = data.map(item => ({
        idResolucion: item.idResolucion,
        fecha: item.fecha,
        archivo:item.archivo,
        token: item.token
      }))
    } catch (errr) {
      errorResolucion.value = errr
      throw errr
    } finally {
      loadingResolucion.value = false
    }
  }


  return {
    agregarResolucionUse,
    getListaResolucionUse,
    listaResolucion,
    loadingResolucion,
    errorResolucion,
  }
}