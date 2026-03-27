import { useState, useEffect } from "react"
import type { Polygon, FeatureCollection } from "geojson"
import type { ZonaCP, ZonasResponse, ZonaCPProperties } from "../Types/Buscador.type"

export function useBuscadorCP() {
    const [query, setQuery] = useState("")
    const [resultados, setResultados] = useState<ZonaCP[]>([])
    const [cpSinaloa, setCpSinaloa] = useState<FeatureCollection<Polygon, ZonaCPProperties> | null>(null)

    const [mapaColonias, setMapaColonias] = useState<
    Record<string, { colonias: string[], estado: string, municipio: string }>
    >({})

    const [estadoGeneral, setEstadoGeneral] = useState("")
    const [selectedIndex, setSelectedIndex] = useState(0)

    const normalizarEstado = (estado: string) => {
    if (!estado) return ""
    if (estado.includes("Veracruz")) return "Veracruz"
    if (estado.includes("Michoacán")) return "Michoacán"
    if (estado.includes("Coahuila")) return "Coahuila"
    return estado
    }

    useEffect(() => {
    fetch("/Data/Sinaloa.geojson")
        .then(res => res.json())
        .then((data: FeatureCollection<Polygon, ZonaCPProperties>) => {
        setCpSinaloa(data)
        })
    }, [])

    useEffect(() => {
    fetch("/Data/Zonas.json")
        .then(res => res.json())
        .then((data: ZonasResponse) => {

        const mapa: Record<string, { colonias: string[], estado: string, municipio: string }> = {}
        let estadoDetectado = ""

        data.NewDataSet.table.forEach((z) => {
            const cp = String(z.d_codigo)

            if (!mapa[cp]) {
            mapa[cp] = {
                colonias: [],
                estado: normalizarEstado(z.d_estado || ""),
                municipio: z.D_mnpio || ""
            }
            }

            mapa[cp].colonias.push(z.d_asenta)

            if (!estadoDetectado && z.d_estado) {
            estadoDetectado = normalizarEstado(z.d_estado)
            }
        })

        setMapaColonias(mapa)
        setEstadoGeneral(estadoDetectado)
        })
    }, [])

    const handleChange = (valor: string) => {
    setQuery(valor)
    const busqueda = valor.toLowerCase().trim()

    if (!busqueda || !cpSinaloa) {
        setResultados([])
        return
    }

    const matchesMap = new Map<string, ZonaCP>()

    cpSinaloa.features.forEach((f) => {
        const cp = String(f.properties.d_cp || "")

        const dataCP = mapaColonias[cp]
        const coloniasTexto = dataCP?.colonias.join(" ").toLowerCase() || ""
        const estado = (dataCP?.estado || estadoGeneral).toLowerCase()

        const textoBusqueda = `${cp} ${coloniasTexto} ${estado}`

        if (textoBusqueda.includes(busqueda)) {
        if (!matchesMap.has(cp)) matchesMap.set(cp, f)
        }
    })

    setResultados(Array.from(matchesMap.values()).slice(0, 5))
    }

    const handleKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>,
    handleSelect: (zona: ZonaCP) => void
    ) => {
    if (resultados.length === 0) return

    if (e.key === "ArrowDown") {
        e.preventDefault()
        setSelectedIndex((prev) => (prev < resultados.length - 1 ? prev + 1 : prev))
    }

    if (e.key === "ArrowUp") {
        e.preventDefault()
        setSelectedIndex((prev) => (prev > 0 ? prev - 1 : prev))
    }

    if (e.key === "Enter") {
        e.preventDefault()
        handleSelect(resultados[selectedIndex])
    }
    }

    return {
    query,
    setQuery,
    resultados,
    selectedIndex,
    mapaColonias,
    estadoGeneral,
    cpSinaloa,
    handleChange,
    handleKeyDown,
    setSelectedIndex
    }
}