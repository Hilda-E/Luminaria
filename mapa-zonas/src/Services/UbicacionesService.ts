import axios from "axios";
import type { Ubicacion } from "../Types/Ubicacion.type";

const API = "http://localhost:8000/api/ubicaciones";

export const obtenerUbicaciones = async (): Promise<Ubicacion[]> => {
  const res = await axios.get(API);
  return res.data;
};

export const crearUbicacion = async (ubicacion: Ubicacion): Promise<Ubicacion> => {
  const res = await axios.post(API, ubicacion);
  return res.data;
};

export const actualizarUbicacion = async (ubicacion: Ubicacion): Promise<Ubicacion> => {
  if (!ubicacion.id) throw new Error("ID requerido");

  const res = await axios.put(`${API}/${ubicacion.id}`, ubicacion);
  return res.data;
};

export const eliminarUbicacion = async (id: number): Promise<void> => {
  await axios.delete(`${API}/${id}`);
};



export const asignarZonaUbicacion = async (
  id: number,
  zona_id: number
): Promise<Ubicacion> => {

  const res = await axios.put(`${API}/${id}/asignar-zona`, {
    zona_id
  })

  return res.data
}