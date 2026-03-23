import { useEffect } from "react"
import type { MapRef } from "react-map-gl/mapbox"
import MapboxDraw from "@mapbox/mapbox-gl-draw"
import type { FeatureCollection, Polygon } from "geojson"
import type { ZonaCPProperties } from "../Types/Buscador.type"

export function useMapEffects(
  modo: string,
  mapLoaded: boolean,
  drawRef: React.MutableRefObject<MapboxDraw | null>,
  mapRef: React.MutableRefObject<MapRef | null>,
  initDraw: () => void,
  zonaBusqueda: FeatureCollection<Polygon, ZonaCPProperties> | null
) {

  useEffect(() => {
    if (!mapLoaded) return
    if (drawRef.current) return
    if (modo === "crearzona") {
      initDraw()
    }
  }, [mapLoaded, modo])

  useEffect(() => {
    if (modo !== "crearzona" && drawRef.current && mapRef.current) {
      mapRef.current.getMap().removeControl(drawRef.current)
      drawRef.current = null
    }
  }, [modo])

  useEffect(() => {
    if (!zonaBusqueda || !mapRef.current) return

    const coords = zonaBusqueda.features[0].geometry.coordinates[0][0]
    const center: [number, number] = [coords[0], coords[1]]

    mapRef.current.flyTo({ center, zoom: 14 })
  }, [zonaBusqueda])
}