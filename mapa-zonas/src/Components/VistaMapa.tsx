import Map, { Marker, Source, Layer } from "react-map-gl/mapbox"
import type {
  MapRef,
  ViewStateChangeEvent,
  MapMouseEvent
} from "react-map-gl/mapbox"

import { useRef, useState } from "react"
import Sidebar from "./Sidebar"
import MapboxDraw from "@mapbox/mapbox-gl-draw"

import ModalZona from "./ModalZona"
import ModalUbicacion from "./ModalUbicacion"
import ModalUbicacionAcciones from "./ModalUbicacionAcciones"
import BuscadorCP from "./BuscadorCP"
import ConfirmModal from "./ConfirmModal"
import DeleteModal from "./DeleteModal"

/* NUEVO */
import ModalAsignarZona from "./ModalAsignarZona"

import lampActive from "../Recourses/lamp-active.png"
import lampInactive from "../Recourses/lamp-inactive.png"

import useMapaZonas from "../Hooks/UseMapaZonas"
import useMapaUbicaciones from "../Hooks/UseMapaUbicaciones"

/*  HOOKS SEPARADOS */
import { useZonasVistaMapa } from "../Hooks/useZonasVistaMapa"
import { guardarCambiosZona } from "../Hooks/useGuardarZona"
import { useMapEffects } from "../Hooks/useMapEffects"
import { buscarZona, asignarZona } from "../Hooks/useAsignacionZona"

import type { ZonaCPProperties } from "../Types/Buscador.type"
import type { FeatureCollection, Polygon } from "geojson"
import type { Props } from "../Types/VistaMapa.Type"

export default function VistaMapa({ modo, setModo }: Props) {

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

  /* 🔥 NUEVO */
  const [modoModalZona, setModoModalZona] = useState<"crear" | "editar">("crear")

  /* 🔥 ZONAS */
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

  /* TOOLTIP */
  const [tooltipZona, setTooltipZona] = useState<string | null>(null)
  const [tooltipPos, setTooltipPos] = useState<{ x: number; y: number } | null>(null)

  /* ASIGNACION */
  const [modalAsignarOpen, setModalAsignarOpen] = useState(false)
  const [ubicacionActivaMapa, setUbicacionActivaMapa] = useState<number | null>(null)

  const isDraggingRef = useRef(false)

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

  /*  UBICACIONES */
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

  /*  EFFECTS SEPARADOS */
  useMapEffects(
    modo,
    mapLoaded,
    drawRef,
    mapRef,
    initDraw,
    zonaBusqueda
  )

  /*  GUARDAR ZONA */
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

  return (
    <>
      <Map
        ref={mapRef}
        {...viewState}
        onMove={(evt: ViewStateChangeEvent) => setViewState(evt.viewState)}
        onClick={handleMapClick}
        onLoad={() => setMapLoaded(true)}
        mapboxAccessToken={import.meta.env.VITE_MAPBOX_TOKEN}
        mapStyle="mapbox://styles/mapbox/streets-v12"
        style={{ width: "100%", height: "100vh" }}
        onMouseMove={(e) => {
          if (!mapRef.current) return

          const map = mapRef.current.getMap()
          if (!map) return

          const layerIds = zonas
            .map(z => `zona-fill-${z.id}`)
            .filter(id => map.getLayer(id)) // 🔥 FIX

          if (layerIds.length === 0) return

          const features = map.queryRenderedFeatures(e.point, {
            layers: layerIds
          })

          if (features.length > 0) {
            const f = features[0]
            setTooltipZona(f.properties?.nombre ?? "")
            setTooltipPos({ x: e.point.x, y: e.point.y })
          } else {
            setTooltipZona(null)
            setTooltipPos(null)
          }
        }}
      >

        <button
          onClick={() => setModalAsignarOpen(true)}
          className="absolute top-4 right-2 z-50 bg-white px-4 py-2 rounded hover:bg-gray-100 shadow-md flex items-center gap-2 text-base"
        >
          <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="2">
            <circle cx="6" cy="12" r="3" />
            <circle cx="18" cy="12" r="3" />
            <line x1="9" y1="12" x2="15" y2="12" />
          </svg>
        </button>

        {ubicaciones.map((u) => (
          <Marker
            key={`${u.id}-${u.nombre}-${u.descripcion}`}
            latitude={u.latitud}
            longitude={u.longitud}
            draggable={modo !== "ver"}

            onDragStart={() => {
              isDraggingRef.current = true
            }}

            onDragEnd={(e) => {
              const oldLat = u.latitud
              const oldLng = u.longitud

              const newLat = e.lngLat.lat
              const newLng = e.lngLat.lng

              const zonaEncontrada = buscarZona(newLat, newLng, zonas)

              setConfirmOpen(true)

              setAccionConfirm(() => async () => {
                moverUbicacion(u, newLat, newLng)
                if (
                  zonaEncontrada?.properties?.id !== undefined &&
                  typeof zonaEncontrada.properties.id === "number" &&
                  typeof u.id === "number"
                ) {
                  const actualizada = await asignarZona(u.id, zonaEncontrada.properties.id)

                  if (actualizada) {
                    Object.assign(u, actualizada)
                  }
                }
                setConfirmOpen(false)
              })

              setAccionCancel(() => () => {
                moverUbicacion(u, oldLat, oldLng)
                setConfirmOpen(false)
              })

              setTimeout(() => {
                isDraggingRef.current = false
              }, 0)
            }}
          >
            <div className="relative">
              {ubicacionActivaMapa === u.id && (
                <div className="pointer-events-none absolute -inset-3 rounded-full bg-blue-400 opacity-30 animate-ping"></div>
              )}
              <img
                src={u.estado === "activo" ? lampActive : lampInactive}
                className={`w-10 h-10 cursor-pointer transition ${
                  ubicacionActivaMapa === u.id ? "scale-110" : ""
                }`}
                title={`${u.nombre}\n${u.descripcion ?? ""}`}
                onMouseDown={() => { isDraggingRef.current = false }}
                onClick={() => {
                  if (isDraggingRef.current) return
                  if (modo !== "crearUbicacion") return
                  setUbicacionSeleccionada(u)
                  setModalOpen(true)
                }}
                onContextMenu={(e) => {
                  e.preventDefault()
                  if (modo === "ver") return
                  setUbicacionSeleccionada(u)
                  setModalAccionesOpen(true)
                }}
              />
            </div>
          </Marker>
        ))}

        {modo === "crearUbicacion" && provisional && (
          <Marker latitude={provisional.latitud} longitude={provisional.longitud}>
            <div className="w-4 h-4 rounded-full border-2 border-gray-700 border-dashed" />
          </Marker>
        )}

        {modo === "ver" && zonas.map((zona) => (
        <Source
          key={`${zona.id}-${zona.properties?.color}`} // 🔥 FIX
          id={`zona-${zona.id}`}
          type="geojson"
          data={zona}
        >
            <Layer
              id={`zona-fill-${zona.id}`}
              type="fill"
              paint={{
                "fill-color": zona.properties?.color ?? "#0080ff",
                "fill-opacity": 0.4
              }}
            />
            <Layer
              id={`zona-line-${zona.id}`}
              type="line"
              paint={{
                "line-color": zona.properties?.color ?? "#0080ff",
                "line-width": 2
              }}
            />
          </Source>
        ))}

        {zonaBusqueda && (
          <Source id="zona-busqueda" type="geojson" data={zonaBusqueda}>
            <Layer
            id="zona-busqueda-line"
              type="line"
              paint={{
                "line-color": "#ff0000",
                "line-width": 3,
                "line-dasharray": [2, 2]
              }}
            />
          </Source>
        )}

        {tooltipZona && tooltipPos && (
          <div
            className="absolute bg-white p-1 rounded shadow text-sm pointer-events-none"
            style={{
              left: tooltipPos.x,
              top: tooltipPos.y - 20,
              transform: "translate(-50%, -100%)"
            }}
          >
            {tooltipZona}
          </div>
        )}

      </Map>

      <BuscadorCP
        onSelectZona={setZonaBusqueda}
        toggleSidebar={() => setSidebarOpen(prev => !prev)}
        zonaActiva={zonaBusqueda}
      />

      <ModalZona
        open={modalZonaOpen}
        nombre={nombre}
        color={color}
        onChangeNombre={setNombre}
        onChangeColor={setColor}
        onClose={() => {
          if (
            zonaSeleccionada &&
            drawRef.current &&
          (!zonaSeleccionada.properties?.id || typeof zonaSeleccionada.properties.id !== "number")
          ) {
            drawRef.current.delete(zonaSeleccionada.id as string)
          }

          setZonaSeleccionada(null)
          setModalZonaOpen(false)
        }}
        onGuardar={guardarCambios}
        modo={modoModalZona} 
      />

      <ModalUbicacion
        open={modalOpen}
        ubicacion={ubicacionSeleccionada}
        onChange={(nueva) => setUbicacionSeleccionada({ ...nueva })}
        onClose={() => {
          setModalOpen(false)
          setUbicacionSeleccionada(null)
          setProvisional(null)
        }}
        onGuardar={() =>
          ubicacionSeleccionada && guardarUbicacion(ubicacionSeleccionada)
        }
      />

      <ModalUbicacionAcciones
        open={modalAccionesOpen}
        ubicacion={ubicacionSeleccionada}
        onClose={() => setModalAccionesOpen(false)}
        onEliminar={(id) => {
          setDeleteOpen(true)
          setAccionConfirm(() => () => {
            eliminarUbicacionLocal(id)
            setDeleteOpen(false)
          })
          setAccionCancel(() => () => { setDeleteOpen(false) })
        }}
        onGuardar={guardarUbicacion}
      />

      <ConfirmModal
        open={confirmOpen}
        mensaje="¿Seguro que deseas realizar este cambio?"
        onConfirm={() => accionConfirm?.()}
        onClose={() => accionCancel?.()}
      />

      <Sidebar
        setModo={setModo}
        open={sidebarOpen}
        setOpen={setSidebarOpen}
      />

      <DeleteModal
        open={deleteOpen}
        onConfirm={() => accionConfirm?.()}
        onClose={() => accionCancel?.()}
      />

      <ModalAsignarZona
        open={modalAsignarOpen}
        ubicaciones={ubicaciones}
        onClose={() => setModalAsignarOpen(false)}
        onAsignar={asignarZona}
        onHoverUbicacion={(id) => setUbicacionActivaMapa(id)}
      />
    </>
  )
}