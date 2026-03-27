import type { Props } from "../Types/ModalAsignarZona.type"
import { useModalAsignarZona } from "../Hooks/UseModalAsignarZona"
import { getCentroide } from "../Utils/geo"

export default function ModalAsignarZona({
    open,
    ubicaciones,
    onClose,
    onAsignar,
    onHoverUbicacion,
    mapRef
}: Props) {

    const {
        zonas,
        ubicacionSeleccionada,
        setUbicacionSeleccionada,
        zonaSeleccionada,
        setZonaSeleccionada,
        position,
        setPosition,
        handleMouseDown,
        handleClose,
        handleVolver
    } = useModalAsignarZona(open, onHoverUbicacion)

    if (!open) return null

    return (
        <div className="fixed inset-0 z-50">

            <div
                style={{
                    transform: `translate(${position.x}px, ${position.y}px)`
                }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
            >

                <div className="bg-white rounded-2xl shadow-2xl w-105 max-h-[80vh] flex flex-col overflow-hidden">

                    {/* HEADER */}
                    <div
                        onMouseDown={handleMouseDown}
                        className="flex items-center justify-between px-4 py-3 border-b border-gray-300 bg-blue-100 cursor-move"
                    >
                        <div className="flex items-center gap-2">
                            {ubicacionSeleccionada && (
                                <button
                                    onClick={handleVolver}
                                    className="p-2 rounded-full hover:bg-gray-200 transition"
                                    title="Volver"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 18l-6-6 6-6" />
                                    </svg>
                                </button>
                            )}

                            <h2 className="text-xl font-semibold text-gray-800">
                                Asignar zona
                            </h2>
                        </div>

                        <button
                            onClick={() => handleClose(onClose)}
                            className="text-gray-400 hover:text-gray-600 text-lg"
                            title="Cerrar"
                        >
                            ✕
                        </button>
                    </div>

                    {/* CONTENIDO */}
                    <div className="p-4 overflow-y-auto ">

                        {!ubicacionSeleccionada && (
                            <div className="space-y-2">
                                {ubicaciones.map((u) => (
                                    <div
                                        key={u.id}
                                        className="border border-gray-200 rounded-xl p-3 cursor-pointer hover:bg-blue-50 transition"
                                        onClick={() => {

                                            setUbicacionSeleccionada(u)
                                            setZonaSeleccionada(u.zona_id ?? null)
                                            if (u.id) onHoverUbicacion?.(u.id)

                                            // MOVER MAPA
                                            if (mapRef?.current) {
                                                mapRef.current.flyTo({
                                                    center: [u.longitud, u.latitud],
                                                    zoom: 17
                                                })
                                            }

                                            //  MOVER MODAL A UN LADO (NO ENCIMA)
                                            setPosition({
                                                x: 240,   // derecha
                                                y: -140   // arriba
                                            })
                                        }}
                                    >
                                        <p className="font-medium text-lg text-gray-800 break-words">{u.nombre}</p>
                                        <p className="text-sm text-gray-500 mt-1 break-words">{u.descripcion}</p>
                                        <p className="text-xs text-gray-400 mt-1">
                                            Zona actual: {u.zona?.nombre ?? "Sin asignar"}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        )}

                        {ubicacionSeleccionada && (
                            <div>
                                <p className="mb-2 text-lg font-semibold text-gray-800 break-words">
                                    {ubicacionSeleccionada.nombre}
                                </p>

                                <select
                                    className="border text-lg border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 p-2 w-full mb-4 rounded-lg outline-none"
                                    value={zonaSeleccionada ?? ""}
                                    onChange={(e) => {
                                        const value = e.target.value
                                        setZonaSeleccionada(value ? Number(value) : null)
                                    }}
                                >
                                    <option value="" disabled>Selecciona zona</option>
                                    {zonas.map((z) => (
                                        <option key={z.id} value={z.id}>
                                            {z.nombre}
                                        </option>
                                    ))}
                                </select>

                                <button
                                    className="bg-blue-600 text-white px-4 py-2 rounded-lg w-full hover:bg-blue-700 transition shadow"
                                    onClick={async () => {

                                        if (!ubicacionSeleccionada || zonaSeleccionada === null) return

                                        const ubicacionId = ubicacionSeleccionada.id
                                        if (typeof ubicacionId !== "number") return

                                        const zona = zonas.find(z => z.id === zonaSeleccionada)
                                        if (!zona) return

                                        const geometry = zona.geojson.geometry
                                        if (geometry.type !== "Polygon") return

                                        const centro = getCentroide(geometry.coordinates)

                                        const actualizada = await onAsignar(ubicacionId, zonaSeleccionada)

                                        if (actualizada) {
                                            Object.assign(ubicacionSeleccionada, {
                                                ...actualizada,
                                                latitud: centro.lat,
                                                longitud: centro.lng
                                            })
                                        }

                                        if (mapRef?.current) {
                                            mapRef.current.flyTo({
                                                center: [centro.lng, centro.lat],
                                                zoom: 17
                                            })
                                        }

                                        setUbicacionSeleccionada(null)
                                        setZonaSeleccionada(null)
                                        onHoverUbicacion?.(0)
                                    }}
                                >
                                    Guardar
                                </button>
                            </div>
                        )}

                    </div>

                </div>
            </div>
        </div>
    )
}