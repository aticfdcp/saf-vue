import axiosService from './axiosService';

const saf = 'user/resolucion/'

export const agregarResolucionService = (request) => {
  return axiosService.post(saf + 'agregarResolucion', request)
}

export const getListaResolucionService = () => {
  return axiosService.get(saf + 'getListaResolucion')
}
