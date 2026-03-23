import type { Ubicacion } from "./Ubicacion.type"
import type { Zona } from "./Zona.type"

export interface Props {
    open: boolean
    ubicaciones: Ubicacion[]
    onClose: () => void
    onAsignar: (ubicacionId: number, zonaId: number) => Promise<Ubicacion>
    onHoverUbicacion?: (id: number) => void
    onMover?: (ubicacion: Ubicacion, lat: number, lng: number) => Promise<void>
}

export type ZonaConGeometria = Zona & {
    geometry: {
    coordinates: number[][][]
    }
}