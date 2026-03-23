import { useEffect, useState } from "react"
import {  obtenerZonas } from "../Services/MapaService"
import type { ZonaGeoJSON, Zona } from "../Types/Zona.type"

export function useZonasVistaMapa(modo: string) {

  const [zonas, setZonas] = useState<ZonaGeoJSON[]>([])
  const [modalZonaOpen, setModalZonaOpen] = useState(false)
  const [zonaSeleccionada, setZonaSeleccionada] = useState<ZonaGeoJSON | null>(null)

  const [nombre, setNombre] = useState("")
  const [color, setColor] = useState("#0080ff")

  useEffect(() => {
    const cargarZonas = async () => {
      if (modo !== "ver" && modo !== "crearzona") return

      const data = await obtenerZonas()

      const formateadas: ZonaGeoJSON[] = data.map((zona: Zona) => ({
        id: String(zona.id ?? crypto.randomUUID()),
        type: "Feature",
        geometry: zona.geojson.geometry,
        properties: {
          id: zona.id ?? 0,
          nombre: zona.nombre,
          color: zona.color
        }
      }))

      setZonas(formateadas)
    }

    cargarZonas()
  }, [modo])

  return {
    zonas,
    modalZonaOpen,
    setModalZonaOpen,
    zonaSeleccionada,
    setZonaSeleccionada,
    nombre,
    setNombre,
    color,
    setColor,
    setZonas
  }
}