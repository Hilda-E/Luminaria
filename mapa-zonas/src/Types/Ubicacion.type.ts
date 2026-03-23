import type { Zona } from "./Zona.type"
export interface Ubicacion {
    id?: number
    nombre: string
    descripcion?: string
    latitud: number
    longitud: number
    estado: string
    zona_id?: number
    zona?: Zona | null
}