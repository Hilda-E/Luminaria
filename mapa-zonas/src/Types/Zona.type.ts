import type { Feature, Polygon } from "geojson"

export interface ZonaProperties {
    id?: number
    nombre?: string
    color?: string
}

export type ZonaGeoJSON = Feature<Polygon, ZonaProperties>

export interface Zona {
    id?: number
    nombre: string
    color: string
    geojson: ZonaGeoJSON
}