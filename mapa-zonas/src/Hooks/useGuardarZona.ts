import { guardarZona, actualizarZona } from "../Services/MapaService"
import type { ZonaGeoJSON } from "../Types/Zona.type"
import MapboxDraw from "@mapbox/mapbox-gl-draw"

export async function guardarCambiosZona(
  zonaSeleccionada: ZonaGeoJSON | null,
  nombre: string,
  color: string,
  drawRef: React.MutableRefObject<MapboxDraw | null>,
  setZonaSeleccionada: (z: ZonaGeoJSON) => void,
  setModalZonaOpen: (v: boolean) => void
) {

  if (!zonaSeleccionada) return

  const id = zonaSeleccionada.properties?.id

  const zonaActualizada: ZonaGeoJSON = {
    ...zonaSeleccionada,
    id: zonaSeleccionada.id,
    properties: {
      ...(zonaSeleccionada.properties ?? {}),
      nombre,
      color
    }
  }

  const draw = drawRef.current

  if (!id) {
    const nuevaZona = await guardarZona({
      nombre,
      color,
      geojson: zonaActualizada
    })

    zonaActualizada.properties.id = nuevaZona.id
    draw?.add(zonaActualizada)
  } else {
    await actualizarZona(id, {
      nombre,
      color,
      geojson: zonaActualizada
    })
  }

  setZonaSeleccionada(zonaActualizada)
  setModalZonaOpen(false)
}