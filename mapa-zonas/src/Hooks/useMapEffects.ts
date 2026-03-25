import { useEffect } from "react"
import type { MapRef } from "react-map-gl/mapbox"
import MapboxDraw from "@mapbox/mapbox-gl-draw"
import type { FeatureCollection, Polygon, MultiPolygon } from "geojson"
import type { ZonaCPProperties } from "../Types/Buscador.type"

export function useMapEffects(
  modo: string,
  mapLoaded: boolean,
  drawRef: React.MutableRefObject<MapboxDraw | null>,
  mapRef: React.MutableRefObject<MapRef | null>,
  initDraw: () => void,
  zonaBusqueda: FeatureCollection<Polygon | MultiPolygon, ZonaCPProperties> | null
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

    const feature = zonaBusqueda.features[0]

    let coords: number[][] = []

    if (feature.geometry.type === "Polygon") {
      coords = feature.geometry.coordinates[0]
    }

    if (feature.geometry.type === "MultiPolygon") {
      coords = feature.geometry.coordinates[0][0]
    }

    if (!coords || coords.length === 0) return

    const lng = coords.reduce((sum, c) => sum + c[0], 0) / coords.length
    const lat = coords.reduce((sum, c) => sum + c[1], 0) / coords.length

    if (isNaN(lng) || isNaN(lat)) return

    const center: [number, number] = [lng, lat]

    mapRef.current.flyTo({ center, zoom: 14 })
  }, [zonaBusqueda])
}