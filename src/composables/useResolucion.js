import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'

import { useAlert } from '@/composables/useAlert'
const { confirm, error, success } = useAlert()

import {getResolucionPublicoService,getResolucionService, getListaResolucionGestionService, agregarResolucionService } from '@/services/resolucionService'

import { API_FILE_IMG100 , API_FILE_PDF} from "@/env"
const img100 = API_FILE_IMG100
const pdf = API_FILE_PDF

export const useResolucion = () => {
  const loadingResolucion = ref(false)
  const errorResolucion = ref(null)
  const tramite = reactive({})
  const listaResolucion = ref([])
  const router = useRouter()
  const estado = reactive([])
  const resolucion = ref(null)
  const agregarResolucionUse = async (value) => {
    loadingResolucion.value = true
    errorResolucion.value = null
    const request = {
      "idEntidad": value.idEntidad,
      "idCarpeta": value.idCarpeta,
      "detalle": value.detalle,
      "descriptor": value.descriptor,
      "descripcion":value.descripcion,
      "numero":value.numeroRes,
      "prefijo":value.prefijo,
      "hoja":value.numeroHoja,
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


  const getListaResolucionGestionUse = async(value) => {
    loadingResolucion.value = true
    errorResolucion.value = null
    listaResolucion.value = []
    try {
      const { data } = await getListaResolucionGestionService(value)
      listaResolucion.value = data.map(item => ({
        idResolucion:item.idResolucion,
        imagen:img100 + item.archivo+'.jpg',
        datos:{
          resolucion:item.resolucion,
          hojaRuta:item.hojaRuta,
          fecha:item.fecha,
          fechaLiteral:item.fechaLiteral,
          entidad: item.entidad,
          tipo:item.tipo,
        },
        detalle:{
          detalle:item.detalle,
          tramite:item.tramite,
          fisico:item.fisico,
        },
        acciones:{
          token:item.token
        }
      }))
    } catch (errr) {
      errorResolucion.value = errr
      throw errr
    } finally {
      loadingResolucion.value = false
    }
  }

  const getResolucionUse = async(value) => {
    loadingResolucion.value = true
    errorResolucion.value = null
    resolucion.value = null
    try {
      const { data } = await getResolucionService(value)
      resolucion.value ={
        idResolucion : data.idResolucion,
        archivoUrl: pdf+data.archivo +'.pdf',
        resolucion:data.resolucion,
        tipo:data.tipo,
        entidad:data.entidad,
        fechaLiteral:data.fechaLiteral,
        hojaRuta:data.hojaRuta,
        detalle:data.detalle
      } 
    } catch (errr) {
      errorResolucion.value = errr
      throw errr
    } finally {
      loadingResolucion.value = false
    }
  }
  const getResolucionPublicoUse = async(value) => {
    loadingResolucion.value = true
    errorResolucion.value = null
    resolucion.value = null
    try {
      const { data } = await getResolucionPublicoService(value)
      resolucion.value ={
        idResolucion : data.idResolucion,
        archivoUrl: pdf+data.archivo +'.pdf',
        resolucion:data.resolucion,
        tipo:data.tipo,
        entidad:data.entidad,
        fechaLiteral:data.fechaLiteral,
        hojaRuta:data.hojaRuta,
        detalle:data.detalle
      } 
    } catch (errr) {
      errorResolucion.value = errr
      throw errr
    } finally {
      loadingResolucion.value = false
    }
  }


  return {
    agregarResolucionUse,
    getListaResolucionGestionUse,
    getResolucionUse,
    getResolucionPublicoUse,
    resolucion,
    listaResolucion,
    loadingResolucion,
    errorResolucion,
  }
}