export interface Props {
    modo: "ver" | "crearzona" | "crearUbicacion"
    setModo: (modo: "ver" | "crearzona" | "crearUbicacion") => void
}