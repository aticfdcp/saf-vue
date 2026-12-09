import axiosService from './axiosService';
import axios from "axios";
import { API_URL } from "@/env";

const api = API_URL;
const saf = 'user/resolucion/'

export const agregarResolucionService = (request) => {
  return axiosService.post(saf + 'agregarResolucion', request)
}

export const getListaResolucionGestionService = (value) => {
  return axiosService.get(saf + 'getListaResolucionGestion',{ params: { gestion: value } })
}

export const getResolucionService = (value) => {
  return axiosService.get(saf + 'getResolucion',{ params: { token: value } })
}

export const getResolucionPublicoService = (value) => {
 return axios.get(api + 'publico/getResolucionPublico', { params: { token: value } })
}
