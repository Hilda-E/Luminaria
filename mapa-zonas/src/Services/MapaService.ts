import axios from "axios"
import type { Zona } from "../Types/Zona.type"

const API = "http://localhost:8000/api/zonas"

export const guardarZona = async (zona: Zona): Promise<Zona> => {
    const res = await axios.post<Zona>(API, zona)
    return res.data
}

export const obtenerZonas = async (): Promise<Zona[]> => {
    const res = await axios.get<Zona[]>(API)
    return res.data
}

export const actualizarZona = async (id: number, zona: Zona): Promise<Zona> => {
    const res = await axios.put<Zona>(`${API}/${id}`, zona)
    return res.data
}

export const eliminarZona = async (id: number): Promise<void> => {
    await axios.delete(`${API}/${id}`)
}

