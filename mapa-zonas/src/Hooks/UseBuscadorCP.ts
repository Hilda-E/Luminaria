import { useState, useEffect } from "react"
import type { ZonaCP, ZonasResponse } from "../Types/Buscador.type"
import { buscarCP } from "../Services/BuscadorService"

export function useBuscadorCP() {
    const [query, setQuery] = useState("")
    const [resultados, setResultados] = useState<ZonaCP[]>([])

    const [mapaColonias, setMapaColonias] = useState<
        Record<string, { colonias: string[], estado: string, municipio: string, localidad: string }>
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
        const trimmedQuery = query.trim()
        
        if (!trimmedQuery) {
            return
        }

        const timeout = setTimeout(() => {
            buscarCP(trimmedQuery).then((data: ZonasResponse) => {
                const mapa: Record<string, { colonias: string[], estado: string, municipio: string, localidad: string }> = {}
                let estadoDetectado = ""
                const matchesMap = new Map<string, ZonaCP>()

                data.NewDataSet.table.forEach((z) => {
                    const cp = String(z.d_codigo)

                    if (!mapa[cp]) {
                        mapa[cp] = {
                            colonias: [],
                            estado: normalizarEstado(z.d_estado || ""),
                            municipio: z.D_mnpio || "",
                            localidad: z.d_localidad || ""
                        }
                    }

                    // Evitar duplicados en colonias
                    if (!mapa[cp].colonias.includes(z.d_asenta)) {
                        mapa[cp].colonias.push(z.d_asenta)
                    }

                    if (!estadoDetectado && z.d_estado) {
                        estadoDetectado = normalizarEstado(z.d_estado)
                    }

                    if (!z.geometry) return

                    const feature: ZonaCP = {
                        type: "Feature",
                        geometry: z.geometry,
                        properties: {
                            d_cp: cp,
                            d_asenta: z.d_asenta,
                            d_estado: z.d_estado,
                            D_mnpio: z.D_mnpio,
                            municipio: z.D_mnpio,
                            localidad: z.d_localidad
                        }
                    }

                    if (!matchesMap.has(cp)) {
                        matchesMap.set(cp, feature)
                    }
                })

                
                setMapaColonias(prev => ({...prev, ...mapa}))
                setEstadoGeneral(estadoDetectado)
                setResultados(Array.from(matchesMap.values()).slice(0, 5))
                setSelectedIndex(0)
            }).catch(() => {
                setResultados([])
                setEstadoGeneral("")
                setSelectedIndex(0)
            })
        }, 300)

        return () => clearTimeout(timeout)

    }, [query])

    const handleChange = (valor: string) => {
        setQuery(valor)
    }

    const clearResults = () => {
        setQuery("")
        setResultados([])
        setSelectedIndex(0)
    }

    const clearAll = () => {
        setQuery("")
        setResultados([])
        setMapaColonias({})
        setEstadoGeneral("")
        setSelectedIndex(0)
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
        handleChange,
        handleKeyDown,
        setSelectedIndex,
        clearResults,
        clearAll
    }
}