import MapboxDraw from "@mapbox/mapbox-gl-draw"
import type { MapRef } from "react-map-gl/mapbox"
import type { Feature, Polygon } from "geojson"

import { obtenerZonas, eliminarZona, actualizarZona } from "../Services/MapaService"

import type { Zona, ZonaGeoJSON } from "../Types/Zona.type"

interface Props {
  mapRef: React.RefObject<MapRef | null>
  drawRef: React.RefObject<MapboxDraw | null>
  setZonaSeleccionada: (zona: ZonaGeoJSON) => void
  setNombre: (nombre: string) => void
  setColor: (color: string) => void
  setModalOpen: (open: boolean) => void

  setModoModalZona: (modo: "crear" | "editar") => void

  onConfirm: (accionOk: () => void, accionCancel: () => void) => void
  onDeleteConfirm: (accionOk: () => void, accionCancel: () => void) => void
}

interface DrawEvent {
  features: Feature<Polygon>[]
}

export default function useMapaZonas({
  mapRef,
  drawRef,
  setZonaSeleccionada,
  setNombre,
  setColor,
  setModalOpen,
  setModoModalZona,
  onConfirm,
  onDeleteConfirm
}: Props) {

  let zonaAnterior: ZonaGeoJSON | null = null
  let recienCreada = false

  // DOBLE CLICK CONTROL MANUAL
  let lastClickTime = 0
  const DOUBLE_CLICK_DELAY = 300

  const initDraw = async () => {

    const map = mapRef.current?.getMap()
    if (!map) return

    if (drawRef.current) return

    map.doubleClickZoom.disable()

    const draw = new MapboxDraw({
      displayControlsDefault: false,
      controls: {
        polygon: true,
        trash: true
      },
      defaultMode: "simple_select"
    })

    drawRef.current = draw
    map.addControl(draw)

    // CARGAR ZONAS
    const zonas: Zona[] = await obtenerZonas()

    zonas.forEach((zona) => {

      const feature: ZonaGeoJSON = {
        id: String(zona.id),
        type: "Feature",
        geometry: zona.geojson.geometry,
        properties: {
          id: zona.id,
          nombre: zona.nombre,
          color: zona.color
        }
      }

      draw.add(feature)

      const mapInstance = mapRef.current?.getMap()

      mapInstance?.setFeatureState(
        {
          source: "mapbox-gl-draw-cold",
          id: feature.id as string
        },
        { color: zona.color }
      )
    })

    // SELECTION CHANGE
    map.on("draw.selectionchange", (e: DrawEvent) => {

      const selected = e.features?.[0] as ZonaGeoJSON | undefined

      if (selected) {

        if (recienCreada) {
          recienCreada = false
          return
        }

        const now = Date.now()

        // DETECTAR DOBLE CLICK
        if (now - lastClickTime < DOUBLE_CLICK_DELAY) {

          setModoModalZona("editar")

          zonaAnterior = JSON.parse(JSON.stringify(selected))

          setZonaSeleccionada(selected)
          setNombre(selected.properties?.nombre ?? "")
          setColor(selected.properties?.color ?? "#0080ff")

          setModalOpen(true)
        }

        lastClickTime = now

        // SOLO SELECCIÓN NORMAL (NO ABRE MODAL)
        setZonaSeleccionada(selected)
        setNombre(selected.properties?.nombre ?? "")
        setColor(selected.properties?.color ?? "#0080ff")
      }

      // TERMINÓ EDICIÓN
      if (!e.features.length && zonaAnterior) {

        const zonaFinal = drawRef.current
          ?.getAll()
          .features.find(f => f.id === zonaAnterior?.id) as ZonaGeoJSON | undefined

        if (!zonaFinal) return

        onConfirm(
          async () => {

            const id = zonaFinal.properties?.id
            if (!id) return

            await actualizarZona(id, {
              nombre: zonaFinal.properties?.nombre ?? "",
              color: zonaFinal.properties?.color ?? "#0080ff",
              geojson: zonaFinal
            })

          },
          () => {

            const draw = drawRef.current
            draw?.delete(zonaFinal.id as string)
            draw?.add(zonaAnterior!)

          }
        )
      }
    })

    // CREAR ZONA
    map.on("draw.create", (e: DrawEvent) => {

      recienCreada = true

      setModoModalZona("crear")

      const feature = e.features[0] as ZonaGeoJSON

      feature.properties = {
        nombre: "",
        color: "#0080ff"
      }

      setZonaSeleccionada(feature)

      setNombre("")
      setColor("#0080ff")

      setModalOpen(true)
    })

    //  FIX REAL: EDITAR AL MOVER VERTICES
    map.on("draw.update", (e: DrawEvent) => {

      const feature = e.features[0] as ZonaGeoJSON

      // GUARDAR ESTADO ANTERIOR PARA CANCELAR
      zonaAnterior = JSON.parse(JSON.stringify(feature))

      setZonaSeleccionada(feature)

      setNombre(feature.properties?.nombre ?? "")
      setColor(feature.properties?.color ?? "#0080ff")

      setModoModalZona("editar")   // 👈 CLAVE
      setModalOpen(true)           // 👈 CLAVE
    })

    //  ELIMINAR
    map.on("draw.delete", async (e: DrawEvent) => {

      const feature = e.features[0] as ZonaGeoJSON
      const id = feature.properties?.id

      onDeleteConfirm(
        async () => {
          if (!id) return
          await eliminarZona(id)
        },
        () => {
          const draw = drawRef.current
          e.features.forEach(f => draw?.add(f))
        }
      )
    })
  }

  return { initDraw }
}