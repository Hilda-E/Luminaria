import type { Feature, Polygon, FeatureCollection } from "geojson";

export interface ZonaCPProperties {
    d_cp: string
    d_asenta?: string
    d_estado?: string
    D_mnpio?: string
    municipio?: string
    localidad?: string
    d_localidad?: string
    estado?: string
    colonias?: string[]
}

export type ZonaCP = Feature<Polygon, ZonaCPProperties>

export interface ZonaDataItem {
    d_codigo: number
    d_asenta: string
    d_estado: string
    D_mnpio: string
    d_localidad: string
    geometry: {
        type: "Polygon"
        coordinates: number[][][]
    } | null
}

export interface ZonasResponse {
    NewDataSet: {
        table: ZonaDataItem[]
    }
}

export interface Props {
    onSelectZona: (zona: FeatureCollection<Polygon, ZonaCPProperties> | null) => void
    toggleSidebar: () => void
    zonaActiva: FeatureCollection<Polygon, ZonaCPProperties> | null
}