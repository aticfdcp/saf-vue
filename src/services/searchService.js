import axios from "axios";
import { API_URL } from "@/env";

const api = API_URL;

export const getSearch = (value) => {
  return axios.get(api + 'publico/buscar', { params: { q: value } })
}