import { useState, useEffect } from "react"
import type { Polygon, FeatureCollection } from "geojson"
import type { ZonaCP, ZonasResponse, ZonaCPProperties } from "../Types/Buscador.type"

export function useBuscadorCP() {
    const [query, setQuery] = useState("")
    const [resultados, setResultados] = useState<ZonaCP[]>([])
    const [cpSinaloa, setCpSinaloa] = useState<FeatureCollection<Polygon, ZonaCPProperties> | null>(null)
    const [mapaColonias, setMapaColonias] = useState<Record<string, string[]>>({})
    const [selectedIndex, setSelectedIndex] = useState(0)

  // Carga geojson
    useEffect(() => {
    fetch("/Data/sinaloa.geojson")
        .then(res => res.json())
        .then((data: FeatureCollection<Polygon, ZonaCPProperties>) => {
        setCpSinaloa(data)
        })
    }, [])

  // Carga colonias por CP
    useEffect(() => {
    fetch("/Data/Zonas.json")
        .then(res => res.json())
        .then((data: ZonasResponse) => {
        const mapa: Record<string, string[]> = {}
        data.NewDataSet.table.forEach((z) => {
            const cp = String(z.d_codigo)
            if (!mapa[cp]) mapa[cp] = []
            mapa[cp].push(z.d_asenta)
        })
        setMapaColonias(mapa)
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
        const colonias = mapaColonias[cp]?.join(" ").toLowerCase() || ""
        if (cp.includes(busqueda) || colonias.includes(busqueda)) {
        if (!matchesMap.has(cp)) matchesMap.set(cp, f)
        }
    })

    setResultados(Array.from(matchesMap.values()).slice(0, 5))
    }

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, handleSelect: (zona: ZonaCP) => void) => {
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
    cpSinaloa,
    handleChange,
    handleKeyDown,
    setSelectedIndex
    }
}