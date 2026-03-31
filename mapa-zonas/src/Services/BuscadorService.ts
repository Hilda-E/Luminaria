import axios from "axios"
import type { ZonasResponse } from "../Types/Buscador.type"

export async function buscarCP(query: string): Promise<ZonasResponse> {
    if (!query) {
        return { NewDataSet: { table: [] } }
    }

    try {
        const response = await axios.get<ZonasResponse>(`http://127.0.0.1:8000/api/buscador-cp?q=${query}`)
        return response.data
    } catch {
        throw new Error("Error al buscar CP")
    }
}