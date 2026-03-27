import type { ZonaCPProperties } from "../Types/Buscador.type"
import type { FeatureCollection, Polygon } from "geojson"

export interface Props {
  open: boolean
  zona: FeatureCollection<Polygon, ZonaCPProperties> | null
  ubicaciones: {
    id: number
    nombre: string
    descripcion?: string
  }[]
  onCrearZona: () => void
  onCrearUbicacion: () => void
  mapaColonias: Record<string, { colonias: string[], estado: string, municipio: string }>
  estadoGeneral: string
}