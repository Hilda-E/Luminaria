import type { FeatureCollection, Polygon } from "geojson"
import type { ZonaCP, Props, ZonaCPProperties } from "../Types/Buscador.type"
import { useBuscadorCP } from "../Hooks/UseBuscadorCP"

export default function BuscadorCP({ onSelectZona, toggleSidebar, zonaActiva }: Props) {
  const {
    query,
    resultados,
    selectedIndex,
    mapaColonias,
    estadoGeneral,
    handleChange,
    handleKeyDown,
    clearResults,
    clearAll
  } = useBuscadorCP()

  const handleSelect = (zona: ZonaCP) => {
    const cp = String(zona.properties.d_cp)
    const dataCP = mapaColonias[cp]

    const geojson: FeatureCollection<Polygon, ZonaCPProperties> = {
      type: "FeatureCollection",
      features: [
        {
          type: "Feature",
          geometry: zona.geometry,
          properties: {
            ...zona.properties,
            // Agregar datos completos de mapaColonias si existen
            d_estado: dataCP?.estado || zona.properties.d_estado,
            D_mnpio: dataCP?.municipio || zona.properties.D_mnpio,
            localidad: dataCP?.localidad || zona.properties.localidad,
            colonias: dataCP?.colonias || []
          }
        }
      ]
    }

    onSelectZona(geojson)
    clearResults()
  }

  return (
    <div className="absolute top-4 left-5 z-80 w-80">

      <div className="flex items-center bg-white rounded-xl shadow-md px-2 py-4 gap-2">
        <button onClick={toggleSidebar} className="p-2 rounded hover:bg-gray-100" title="Menú">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="black" className="w-5 h-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16"/>
          </svg>
        </button>

        <input
          className="flex-1 outline-none text-x"
          placeholder="Buscar colonia o CP"
          value={query}
          onChange={e => handleChange(e.target.value)}
          onKeyDown={e => handleKeyDown(e, handleSelect)}
        />

        <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <circle cx="11" cy="11" r="8" strokeWidth="2" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" strokeWidth="2" />
        </svg>

        {zonaActiva && (
        <button
          onClick={() => {
            onSelectZona(null)       
            clearAll()          
        }}
        className="p-1 rounded hover:bg-gray-100"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" stroke="black" strokeWidth={2} fill="none" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 6l12 12M6 18L18 6" />
            </svg>
          </button>
        )}
      </div>

      {resultados.length > 0 && (
        <div className="mt-2 bg-white rounded-xl shadow-lg overflow-hidden">
          {resultados.map((f, i) => {
            const cp = String(f.properties.d_cp)

            const dataCP = mapaColonias[cp]
            const colonias = dataCP?.colonias || []
            const estado = dataCP?.estado || estadoGeneral

            return (
              <div key={i} onClick={() => handleSelect(f)}
                    className={`flex items-start gap-3 px-4 py-3 cursor-pointer border-b last:border-none
                      ${i === selectedIndex ? "bg-gray-100" : "hover:bg-gray-100"}`}>
                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-gray-500 mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeWidth="2" d="M12 21s-6-5.686-6-10a6 6 0 1112 0c0 4.314-6 10-6 10z" />
                  <circle cx="12" cy="11" r="2" strokeWidth="2" />
                </svg>

                <div className="text-sm">
                  <div className="font-medium">
                    {cp} {colonias.length > 0 ? colonias[0] : estado}
                  </div>
                  <div className="text-gray-500 text-xs">
                    {colonias.length > 1 ? colonias.slice(1, 3).join(", ") : ""}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}

    </div>
  )
}