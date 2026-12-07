import axiosService from './axiosService';

const saf = 'user/tramite/'

export const agregarTramiteService = (request) => {
  return axiosService.post(saf + 'agregarTramite', request)
}

export const agregarCarpetaService = (request) => {
  return axiosService.post(saf + 'agregarCarpeta', request)
}

export const getListaTramiteService = () => {
  return axiosService.get(saf + 'getListaTramite')
}

