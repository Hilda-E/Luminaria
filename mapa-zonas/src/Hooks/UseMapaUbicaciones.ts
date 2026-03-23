import { useState, useEffect } from "react";

import {
  obtenerUbicaciones,
  crearUbicacion,
  actualizarUbicacion,
  eliminarUbicacion,
} from "../Services/UbicacionesService";

import type { Ubicacion } from "../Types/Ubicacion.type";


export default function useMapaUbicaciones() {

  const [ubicaciones, setUbicaciones] = useState<Ubicacion[]>([]);
  const [ubicacionSeleccionada, setUbicacionSeleccionada] =
    useState<Ubicacion | null>(null);

  const [provisional, setProvisional] =
    useState<Ubicacion | null>(null);

  const [modalOpen, setModalOpen] = useState(false);
  const [modalAccionesOpen, setModalAccionesOpen] = useState(false);

  const cargarUbicaciones = async () => {

    try {

      const data = await obtenerUbicaciones();
      setUbicaciones(data);

    } catch (error) {
      console.error("Error cargando ubicaciones:", error);
    }

  };

  const crearProvisional = (lat: number, lng: number) => {

    const nueva: Ubicacion = {
      nombre: "",
      descripcion: "",
      latitud: lat,
      longitud: lng,
      estado: "activo",
    };

    setProvisional(nueva);
    setUbicacionSeleccionada(nueva);
    setModalOpen(true);

  };

  const guardarUbicacion = async (ubicacion: Ubicacion) => {

    try {

      let nuevaUbicacion: Ubicacion;

      if (ubicacion.id) {
  await actualizarUbicacion(ubicacion);


  nuevaUbicacion = ubicacion;

} else {
  nuevaUbicacion = await crearUbicacion(ubicacion);
}

      setUbicaciones((prev) => {

        const index = prev.findIndex((u) => u.id === nuevaUbicacion.id);

        if (index >= 0) {

          const copy = [...prev];
          copy[index] = nuevaUbicacion;
          return copy;

        }

        return [...prev, nuevaUbicacion];

      });

      setProvisional(null);
      setModalOpen(false);

    } catch (error) {
      console.error("Error guardando ubicación:", error);
    }

  };

  const moverUbicacion = async (
    ubicacion: Ubicacion,
    lat: number,
    lng: number
  ) => {

    await guardarUbicacion({
      ...ubicacion,
      latitud: lat,
      longitud: lng,
    });

  };

  const eliminarUbicacionLocal = async (id: number) => {

    try {

      await eliminarUbicacion(id);

      setUbicaciones((prev) =>
        prev.filter((u) => u.id !== id)
      );

      setModalAccionesOpen(false);

    } catch (error) {
      console.error("Error eliminando ubicación:", error);
    }

  };

  const cambiarEstado = async (ubicacion: Ubicacion) => {

    try {

      const nuevo = {
        ...ubicacion,
        estado: ubicacion.estado === "activo"
          ? "inactivo"
          : "activo"
      };

      const actualizado = await actualizarUbicacion(nuevo);

      setUbicaciones((prev) =>
        prev.map((u) =>
          u.id === actualizado.id ? actualizado : u
        )
      );

    } catch (error) {
      console.error("Error cambiando estado:", error);
    }

  };

  useEffect(() => {

    const init = async () => {
      await cargarUbicaciones();
    };

    init();

  }, []);

  return {

    ubicaciones,

    ubicacionSeleccionada,
    setUbicacionSeleccionada,

    provisional,

    modalOpen,
    setModalOpen,

    modalAccionesOpen,
    setModalAccionesOpen,

    cargarUbicaciones,

    crearProvisional,
    guardarUbicacion,
    moverUbicacion,

    eliminarUbicacionLocal,
    cambiarEstado,
    setProvisional,
    };

}