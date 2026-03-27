import { useRef, useState, useEffect } from "react"
import type {
  MapRef,
  MapMouseEvent
} from "react-map-gl/mapbox"
import MapboxDraw from "@mapbox/mapbox-gl-draw"

import useMapaZonas from "../Hooks/UseMapaZonas"
import useMapaUbicaciones from "../Hooks/UseMapaUbicaciones"

import { useZonasVistaMapa } from "../Hooks/useZonasVistaMapa"
import { guardarCambiosZona } from "../Hooks/useGuardarZona"
import { useMapEffects } from "../Hooks/useMapEffects"
import { buscarZona, asignarZona } from "../Hooks/useAsignacionZona"
import { useBuscadorCP } from "../Hooks/UseBuscadorCP"

import type { ZonaCPProperties } from "../Types/Buscador.type"
import type { FeatureCollection, Polygon } from "geojson"
import type { Props } from "../Types/VistaMapa.Type"
import type { ZonaGeoJSON } from "../Types/Zona.type"

export function useVistaMapa({ modo, setModo }: Props) {

  const [sidebarOpen, setSidebarOpen] = useState(false)
  const mapRef = useRef<MapRef | null>(null)
  const drawRef = useRef<MapboxDraw | null>(null)

  const [mapLoaded, setMapLoaded] = useState(false)

  const [viewState, setViewState] = useState({
    longitude: -106.4200,
    latitude: 23.2006,
    zoom: 15
  })

  const [confirmOpen, setConfirmOpen] = useState(false)
  const [deleteOpen, setDeleteOpen] = useState(false)

  const [accionConfirm, setAccionConfirm] = useState<(() => void) | null>(null)
  const [accionCancel, setAccionCancel] = useState<(() => void) | null>(null)

  const [modoModalZona, setModoModalZona] = useState<"crear" | "editar">("crear")

  const {
    zonas,
    modalZonaOpen,
    setModalZonaOpen,
    zonaSeleccionada,
    setZonaSeleccionada,
    nombre,
    setNombre,
    color,
    setColor
  } = useZonasVistaMapa(modo)

  const [tooltipZona, setTooltipZona] = useState<string | null>(null)
  const [tooltipPos, setTooltipPos] = useState<{ x: number; y: number } | null>(null)

  const [modalAsignarOpen, setModalAsignarOpen] = useState(false)
  const [ubicacionActivaMapa, setUbicacionActivaMapa] = useState<number | null>(null)

  const [modalCPInfoOpen, setModalCPInfoOpen] = useState(false)

  const [crearZonaDesdeCP, setCrearZonaDesdeCP] = useState<ZonaGeoJSON | null>(null)

  const isDraggingRef = useRef(false)

  const { mapaColonias, estadoGeneral } = useBuscadorCP()

  const { initDraw } = useMapaZonas({
    mapRef,
    drawRef,
    setZonaSeleccionada,
    setNombre,
    setColor,
    setModalOpen: setModalZonaOpen,
    setModoModalZona,

    onConfirm: (ok, cancel) => {
      setConfirmOpen(true)

      setAccionConfirm(() => () => {
        ok()
        setConfirmOpen(false)
      })

      setAccionCancel(() => () => {
        cancel()
        setConfirmOpen(false)
      })
    },

    onDeleteConfirm: (ok, cancel) => {
      setDeleteOpen(true)

      setAccionConfirm(() => () => {
        ok()
        setDeleteOpen(false)
      })

      setAccionCancel(() => () => {
        cancel()
        setDeleteOpen(false)
      })
    }
  })

  const {
    ubicaciones,
    ubicacionSeleccionada,
    setUbicacionSeleccionada,
    provisional,
    setProvisional,
    modalOpen,
    setModalOpen,
    modalAccionesOpen,
    setModalAccionesOpen,
    crearProvisional,
    guardarUbicacion,
    moverUbicacion,
    eliminarUbicacionLocal
  } = useMapaUbicaciones()

  const handleMapClick = (event: MapMouseEvent) => {
    if (modo !== "crearUbicacion") return
    crearProvisional(event.lngLat.lat, event.lngLat.lng)
  }

  const [zonaBusqueda, setZonaBusqueda] =
    useState<FeatureCollection<Polygon, ZonaCPProperties> | null>(null)

  useMapEffects(
    modo,
    mapLoaded,
    drawRef,
    mapRef,
    initDraw,
    zonaBusqueda
  )

  useEffect(() => {
    if (!crearZonaDesdeCP) return
    if (!drawRef.current) return
    if (modo !== "crearzona") return

    const nuevaZona = crearZonaDesdeCP

    drawRef.current.add(nuevaZona)

    drawRef.current.changeMode("simple_select", {
      featureIds: [nuevaZona.id as string]
    })

    setTimeout(() => {
      setZonaSeleccionada(nuevaZona)
      setNombre("")
      setColor("#0080ff")
      setModoModalZona("crear")
      setModalZonaOpen(true)
      setCrearZonaDesdeCP(null)
    }, 0)

  }, [crearZonaDesdeCP, modo])

  const guardarCambios = () => {
    if (zonaSeleccionada && drawRef.current) {
      const features = drawRef.current.getAll().features
      const feature = features.find(f => f.id === zonaSeleccionada.id)
      if (feature) feature.properties = { ...feature.properties, nombre }
    }
    guardarCambiosZona(
      zonaSeleccionada,
      nombre,
      color,
      drawRef,
      setZonaSeleccionada,
      setModalZonaOpen
    )
  }

  const pointInPolygon = (point: [number, number], polygon: number[][][]) => {
    const [x, y] = point
    let inside = false

    const vs = polygon[0]

    for (let i = 0, j = vs.length - 1; i < vs.length; j = i++) {
      const xi = vs[i][0], yi = vs[i][1]
      const xj = vs[j][0], yj = vs[j][1]

      const intersect =
        yi > y !== yj > y &&
        x < ((xj - xi) * (y - yi)) / (yj - yi) + xi

      if (intersect) inside = !inside
    }

    return inside
  }

  const ubicacionesEnZona = ubicaciones
    .filter((u): u is Required<typeof u> => u.id !== undefined)
    .filter(u => {
      if (!zonaBusqueda) return false

      const feature = zonaBusqueda.features[0]
      if (!feature) return false

      const polygon = feature.geometry.coordinates

      return pointInPolygon(
        [u.longitud, u.latitud],
        polygon
      )
    })

  return {
    modo,
    setModo,
    sidebarOpen,
    setSidebarOpen,
    mapRef,
    drawRef,
    mapLoaded,
    setMapLoaded,
    viewState,
    setViewState,
    confirmOpen,
    setConfirmOpen,
    deleteOpen,
    setDeleteOpen,
    accionConfirm,
    setAccionConfirm,
    accionCancel,
    setAccionCancel,
    modoModalZona,
    setModoModalZona,
    zonas,
    modalZonaOpen,
    setModalZonaOpen,
    zonaSeleccionada,
    setZonaSeleccionada,
    nombre,
    setNombre,
    color,
    setColor,
    tooltipZona,
    setTooltipZona,
    tooltipPos,
    setTooltipPos,
    modalAsignarOpen,
    setModalAsignarOpen,
    ubicacionActivaMapa,
    setUbicacionActivaMapa,
    modalCPInfoOpen,
    setModalCPInfoOpen,
    crearZonaDesdeCP,
    setCrearZonaDesdeCP,
    isDraggingRef,
    mapaColonias,
    estadoGeneral,
    ubicaciones,
    ubicacionSeleccionada,
    setUbicacionSeleccionada,
    provisional,
    setProvisional,
    modalOpen,
    setModalOpen,
    modalAccionesOpen,
    setModalAccionesOpen,
    crearProvisional,
    guardarUbicacion,
    moverUbicacion,
    eliminarUbicacionLocal,
    handleMapClick,
    zonaBusqueda,
    setZonaBusqueda,
    guardarCambios,
    ubicacionesEnZona,
    buscarZona,
    asignarZona
  }
}