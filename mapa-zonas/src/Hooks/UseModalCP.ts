import { useState } from "react"

export function useModalCP() {
    const [activo, setActivo] = useState<"zona" | "ubicacion" | null>(null)

    const activarZona = (callback: () => void) => {
    setActivo("zona")
    callback()
    setTimeout(() => setActivo(null), 0)
    }

    const activarUbicacion = (callback: () => void) => {
    setActivo("ubicacion")
    callback()
    setTimeout(() => setActivo(null), 0)
    }

    return { activo, activarZona, activarUbicacion }
}