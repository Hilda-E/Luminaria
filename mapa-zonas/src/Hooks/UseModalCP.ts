import { useState } from "react"

export function useModalCP() {
    const [activo, setActivo] = useState<"zona" | "ubicacion" | null>(null)

    const activarZona = (callback: () => void) => {
    setActivo("zona")
    try {
        callback()
    } finally {
        setActivo(null)
    }
    }

    const activarUbicacion = (callback: () => void) => {
    setActivo("ubicacion")
    try {
        callback()
    } finally {
        setActivo(null)
    }
    }

    return { activo, activarZona, activarUbicacion }
}