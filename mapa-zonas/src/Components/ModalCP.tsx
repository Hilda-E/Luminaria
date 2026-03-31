import type { Props } from "../Types/ModalCP.type"
import { useState, useEffect, useRef } from "react"
import { buscarCP } from "../Services/BuscadorService"

export default function ModalCPInfo({
  open,
  zona,
  ubicaciones,
  onCrearZona,
  onCrearUbicacion,
  mapaColonias
}: Props) {

  const [dataLocal, setDataLocal] = useState<{ colonias: string[], estado: string, municipio: string, localidad: string } | null>(null)
  const loadingRef = useRef(false)

  useEffect(() => {
    if (!zona || !open) {
      return
    }

    const props = zona.features[0]?.properties
    const cp = String(props?.d_cp || "")
    const dataCP = mapaColonias[cp]

    // Si tenemos datos en mapaColonias, no buscar localmente
    if (dataCP) {
      loadingRef.current = false
      return
    }

    // Solo hacer búsqueda si no tenemos datos en mapaColonias y no estamos cargando
    if (cp && !dataCP && !loadingRef.current) {
      loadingRef.current = true
      const controller = new AbortController()
      
      buscarCP(cp).then((data) => {
        if (!controller.signal.aborted && data.NewDataSet.table.length > 0) {
          const colonias = [...new Set(data.NewDataSet.table.map(item => item.d_asenta))].sort()
          const firstItem = data.NewDataSet.table[0]
          setDataLocal({
            colonias,
            estado: firstItem.d_estado || "",
            municipio: firstItem.D_mnpio || "",
            localidad: firstItem.d_localidad
          })
        }
        loadingRef.current = false
      }).catch(() => {
        loadingRef.current = false
      })

      return () => {
        controller.abort()
      }
    }
  }, [zona, open, mapaColonias])

  if (!open || !zona) return null

  const props = zona.features[0]?.properties
  const cp = String(props?.d_cp || "")
  const dataCP = mapaColonias[cp]
  

  const estado = props?.d_estado || dataCP?.estado || dataLocal?.estado || ""
  const municipio = props?.D_mnpio || dataCP?.municipio || dataLocal?.municipio || ""
  const localidad = props?.localidad || dataCP?.localidad || dataLocal?.localidad || ""
  const colonias = props?.colonias && props.colonias.length > 0 ? props.colonias : (dataCP?.colonias || dataLocal?.colonias || [])

  if (!cp || (!estado && !municipio && colonias.length === 0 && !dataCP && !dataLocal)) {
    return null
  }

  const descripcionColonias = colonias && colonias.length > 0 
    ? colonias.join(", ")
    : ""

  // Si localidad y municipio son iguales, mostrar solo uno
  const titulo = localidad && municipio && localidad.toLowerCase() === municipio.toLowerCase()
    ? `${municipio}, ${estado}`
    : `${localidad}, ${municipio}, ${estado}`

  return (
    <div className="absolute top-20 left-58 mt-4 -translate-x-1/2 w-105 bg-white rounded-2xl shadow-xl z-50 overflow-hidden">
      
      <div className="bg-[#f88a4f] text-white p-4 cursor-pointer">
        <div className="text-sm opacity-90 mt-1 space-y-1">
          <p className="font-bold text-xl">
            {cp} - {titulo}
          </p>
          <p className="text-sm text-gray-100 italic">
            {descripcionColonias}
          </p>
        </div>
      </div>

      <div className="flex justify-around py-4 border-b border-orange-100">

        <button
          onClick={() => onCrearZona()}
          className="flex flex-col items-center gap-1 text-sm hover:opacity-80 transition"
        >
          <div className="w-12 h-12 rounded-full flex items-center justify-center bg-[#ffbb997c] hover:bg-[#ffae86]">
            <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 6l5-2 6 2 5-2v12l-5 2-6-2-5 2z" />
              <path d="M9 4v12M15 6v12" />
            </svg>
          </div>
          Zona
        </button>

        <button
          onClick={() => onCrearUbicacion()}
          className="flex flex-col items-center gap-1 text-sm hover:opacity-80 transition"
        >
          <div className="w-12 h-12 rounded-full flex items-center justify-center bg-[#ffbb997c] hover:bg-[#ffae86]">
            <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M11 20s6-5 6-9a6 6 0 1 0-12 0c0 4 6 9 6 9z" />
              <circle cx="11" cy="11" r="2" />
            </svg>
          </div>
          Ubicación
        </button>

      </div>

      <div className="max-h-48 overflow-y-auto scroll-smooth">
        {ubicaciones.length === 0 && (
          <p className="text-center text-gray-500 py-4">Sin ubicaciones</p>
        )}

        {ubicaciones.map(u => (
          <div key={u.id} className="px-4 py-2 text-sm hover:bg-gray-50 transition">
            <p className="font-semibold">{u.nombre}</p>
            <p className="text-gray-500">{u.descripcion}</p>
          </div>
        ))}
      </div>

    </div>
  )
}