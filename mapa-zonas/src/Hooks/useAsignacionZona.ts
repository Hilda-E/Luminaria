import { puntoEnPoligono } from "../Utils/ZonasUtils"
import { asignarZonaUbicacion } from "../Services/UbicacionesService"
import type { ZonaGeoJSON } from "../Types/Zona.type"

export function buscarZona(
  lat: number,
  lng: number,
  zonas: ZonaGeoJSON[]
): ZonaGeoJSON | null {

  for (const zona of zonas) {
    if (puntoEnPoligono(lat, lng, zona)) {
      return zona
    }
  }

  return null
}

export async function asignarZona(
  ubicacionId: number,
  zonaId: number
) {
  return await asignarZonaUbicacion(ubicacionId, zonaId)
}