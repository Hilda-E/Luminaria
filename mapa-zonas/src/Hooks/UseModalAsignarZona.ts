import { useEffect, useState, useRef } from "react"
import type { Ubicacion } from "../Types/Ubicacion.type"
import type { ZonaConGeometria } from "../Types/ModalAsignarZona.type"
import { obtenerZonas } from "../Services/MapaService"

export function useModalAsignarZona(
  open: boolean,
  onHoverUbicacion?: (id: number) => void
) {

  const [zonas, setZonas] = useState<ZonaConGeometria[]>([])
  const [ubicacionSeleccionada, setUbicacionSeleccionada] = useState<Ubicacion | null>(null)
  const [zonaSeleccionada, setZonaSeleccionada] = useState<number | null>(null)

  const [position, setPosition] = useState(() => ({ x: 0, y: 0 }))
  const dragging = useRef(false)
  const offset = useRef({ x: 0, y: 0 })

  const handleMouseDown = (e: React.MouseEvent) => {
    dragging.current = true
    offset.current = {
      x: e.clientX - position.x,
      y: e.clientY - position.y
    }
  }

  const handleMouseMove = (e: MouseEvent) => {
    if (!dragging.current) return

    setPosition({
      x: e.clientX - offset.current.x,
      y: e.clientY - offset.current.y
    })
  }

  const handleMouseUp = () => {
    dragging.current = false
  }

  useEffect(() => {
    window.addEventListener("mousemove", handleMouseMove)
    window.addEventListener("mouseup", handleMouseUp)

    return () => {
      window.removeEventListener("mousemove", handleMouseMove)
      window.removeEventListener("mouseup", handleMouseUp)
    }
  }, [])

  useEffect(() => {
    if (!open) return

    const cargar = async () => {
      try {
        const data = await obtenerZonas()
        setZonas(data as ZonaConGeometria[])
      } catch (error) {
        console.error("Error cargando zonas:", error)
      }
    }

    cargar()
  }, [open])


  const handleClose = (onClose: () => void) => {
    setUbicacionSeleccionada(null)
    setPosition({ x: 0, y: 0 })
    setZonaSeleccionada(null)
    onHoverUbicacion?.(0)
    onClose()
  }

  const handleVolver = () => {
    setUbicacionSeleccionada(null)
    setZonaSeleccionada(null)
    setPosition({ x: 0, y: 0 })
    onHoverUbicacion?.(0)
  }

  return {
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
  }
}