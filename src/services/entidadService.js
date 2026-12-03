import axiosService from './axiosService';

const saf = 'user/entidad/'

export const agregarEntidadService = (request) => {
    return axiosService.post(saf + 'agregarEntidad', request)
}

export const getEntidadService = () => {
    return axiosService.get(saf + 'getEntidad')
}
