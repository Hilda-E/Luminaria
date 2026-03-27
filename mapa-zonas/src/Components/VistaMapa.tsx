/* eslint-disable @typescript-eslint/no-unused-vars */
import Map, { Marker, Source, Layer } from "react-map-gl/mapbox"
import type {
  ViewStateChangeEvent
} from "react-map-gl/mapbox"

import Sidebar from "./Sidebar"
import ModalZona from "./ModalZona"
import ModalUbicacion from "./ModalUbicacion"
import ModalUbicacionAcciones from "./ModalUbicacionAcciones"
import BuscadorCP from "./BuscadorCP"
import ConfirmModal from "./ConfirmModal"
import DeleteModal from "./DeleteModal"
import type { ZonaGeoJSON } from "../Types/Zona.type"
import ModalAsignarZona from "./ModalAsignarZona"
import ModalCPInfo from "./ModalCP"

import lampActive from "../Recourses/lamp-active.png"
import lampInactive from "../Recourses/lamp-inactive.png"

import { useVistaMapa } from "../Hooks/UseVistaMapa"
import type { Props } from "../Types/VistaMapa.Type"

export default function VistaMapa(props: Props) {

  const {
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
  } = useVistaMapa(props)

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
          const features = mapRef.current.queryRenderedFeatures(e.point, {
            layers: zonas.map(z => `zona-fill-${z.id}`)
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

        {(modo === "crearUbicacion" || modo === "crearzona") && (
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
        )}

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
          <Source key={zona.id} id={`zona-${zona.id}`} type="geojson" data={zona}>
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
        onSelectZona={(geojson) => {
          setZonaBusqueda(geojson)
          setModalCPInfoOpen(true)
        }}
        toggleSidebar={() => setSidebarOpen(prev => !prev)}
        zonaActiva={zonaBusqueda}
      />

 <ModalCPInfo
        open={modalCPInfoOpen}
        zona={zonaBusqueda}
        ubicaciones={ubicacionesEnZona}
        mapaColonias={mapaColonias}
        estadoGeneral={estadoGeneral}
        onCrearZona={() => {
          if (!zonaBusqueda) return

          const feature = zonaBusqueda.features[0]

          const nuevaZona: ZonaGeoJSON = {
            id: crypto.randomUUID(),
            type: "Feature",
            geometry: feature.geometry,
            properties: {
              nombre: "",
              color: "#0080ff"
            }
          }

          setModo("crearzona")
          setCrearZonaDesdeCP(nuevaZona)
          setModalCPInfoOpen(false)
        }}
        onCrearUbicacion={() => {
          setModo("crearUbicacion")
          setModalCPInfoOpen(false)
        }}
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
        mapRef={mapRef}
      />
    </>
  )
}