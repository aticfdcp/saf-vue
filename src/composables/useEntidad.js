import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'

import { useAlert } from '@/composables/useAlert'
const { confirm, error, success } = useAlert()

import { getEntidadService,agregarEntidadService } from '@/services/entidadService'

export const useEntidad = () => {
  const loadingEntidad = ref(false)
  const errorEntidad = ref(null)
  const entidad = reactive({})
  const listaEntidad = ref([])
  const router = useRouter()
  const estado = reactive([])

  const agregarEntidadUse = async (value) => {
    loadingEntidad.value = true
    errorEntidad.value = null
    const request = {
      "nombre": value.nombre.trim().toUpperCase(),
      "tipo": value.tipo,
      "sigla": value.sigla.trim().toUpperCase(),
    }
    console.log(request)
    const resultAlert = await confirm('Agregar Entidad', 'Desea Agregar la entidad '+request.nombre+' ??', '')
    if (resultAlert.isConfirmed) {
      try {
        const resultService = await agregarEntidadService(request)
        if (resultService.status == 201) {
          await success('Well Done !!', 'Entidad agregada con exito.')
          return true
        } else {
          await error('Error !!!', 'Datos Incinsostentes', 'Revice e intente nuevamente')
          return false
        }
      } catch (errr) {
        errorEntidad.value = errr
        await error('Error !!!', 'Servicio No disponible', errr)
        return false
      } finally {
        loadingEntidad.value = false
      }
    } else {
      await error('Error !!!!!', 'Datos Cancelados', '')
      return false
    }
  }

  const getEntidadUse = async () => {
    loadingEntidad.value = true
    errorEntidad.value = null
    listaEntidad.value = []
    try {
      const lista = await getEntidadService()
      console.log(lista.data)
      listaEntidad.value = lista.data.map(item => ({
        idEntidad: item.idEntidad,
        nombre:item.nombre,
        sigla:item.sigla,
        tipo:item.tipo,
        token:item.token,
        tramites:item.tramites
      }))

    } catch (errr) {
      errorEntidad.value = errr
      throw errr
    } finally {
      loadingEntidad.value = false
    }
    
  }
  
  return{
    agregarEntidadUse,
    getEntidadUse,
    loadingEntidad,
    errorEntidad,
    listaEntidad,
  }
}