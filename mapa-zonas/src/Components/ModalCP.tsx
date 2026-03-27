import type { Props } from "../Types/ModalCP.type"
import { useModalCP } from "../Hooks/UseModalCP"

export default function ModalCPInfo({
  open,
  zona,
  ubicaciones,
  onCrearZona,
  onCrearUbicacion,
  mapaColonias,
  estadoGeneral
}: Props) {

  const { activo, activarZona, activarUbicacion } = useModalCP()

  if (!open || !zona) return null

  const props = zona.features[0]?.properties

  const cp = props?.d_cp || ""
  const dataCP = mapaColonias[cp]

  const colonias =
    dataCP?.colonias ||
    (props?.d_asenta ? [props.d_asenta] : [])

  const estado =
    dataCP?.estado ||
    props?.d_estado ||
    estadoGeneral

  const municipio =
    dataCP?.municipio ||
    props?.D_mnpio ||
    "Sin municipio"

  return (
    <div className="absolute top-20 left-58 mt-4 -translate-x-1/2 w-105 bg-white rounded-2xl shadow-xl z-50 overflow-hidden">
      
      <div className="bg-[#f88a4f] text-white p-4 cursor-pointer">
        <div className="text-sm opacity-90 mt-1 space-y-1">
          <p className="font-bold text-xl">
            {cp} - {municipio}, {estado}
          </p>
          <p className="text-base">
            {colonias.slice(0, 5).join(", ")}
            {colonias.length > 5 && " ..."}
          </p>
        </div>
      </div>

      <div className="flex justify-around py-4 border-b border-orange-100">

        <button
          onClick={() => activarZona(onCrearZona)}
          className="flex flex-col items-center gap-1 text-sm"
        >
          <div className={`w-12 h-12 rounded-full flex items-center justify-center transition ${
            activo === "zona"
              ? "bg-[#f88a4f] text-white"
              : "bg-[#ffbb997c] hover:bg-[#ffae86]"
          }`}>
            <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 6l5-2 6 2 5-2v12l-5 2-6-2-5 2z" />
              <path d="M9 4v12M15 6v12" />
            </svg>
          </div>
          Zona
        </button>

        <button
          onClick={() => activarUbicacion(onCrearUbicacion)}
          className="flex flex-col items-center gap-1 text-sm"
        >
          <div className={`w-12 h-12 rounded-full flex items-center justify-center transition ${
            activo === "ubicacion"
              ? "bg-[#f88a4f] text-white"
              : "bg-[#ffbb997c] hover:bg-[#ffae86]"
          }`}>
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