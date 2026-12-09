
import { ref } from "vue"
import { useRouter } from "vue-router"
import { getSearch } from "@/services/searchService"

export function useSearch() {

  const router = useRouter()

  const busqueda = ref("")
  const resultados = ref([])
  const totalResultados = ref(0)

  const cargando = ref(false)
  const error = ref(null)

  const buscar = async () => {

    const consulta = busqueda.value.trim()

    if (!consulta) {
      resultados.value = []
      totalResultados.value = 0
      return;
    }

    cargando.value = true
    error.value = null

    try {

      const response = await getSearch(consulta)

      resultados.value = response.data.resultados || []
      totalResultados.value = response.data.totalResultados || 0

      // Navegar a la página de resultados
      router.push({
        name: "resultados-busqueda",
        query: { q: consulta }
      })

    } catch (err) {

      console.error("Error al buscar resoluciones:", err)

      error.value =
        err.response?.data?.message ||
        "No fue posible realizar la búsqueda."

      resultados.value = []
      totalResultados.value = 0

    } finally {

      cargando.value = false

    }
  }

  const limpiarBusqueda = () => {
    busqueda.value = ""
    resultados.value = []
    totalResultados.value = 0
    error.value = null
  }

  return {
    busqueda,
    resultados,
    totalResultados,
    cargando,
    error,
    buscar,
    limpiarBusqueda
  }
}
