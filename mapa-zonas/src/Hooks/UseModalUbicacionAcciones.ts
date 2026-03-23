import { useState, useEffect, useRef } from "react";
import type { Ubicacion } from "../Types/Ubicacion.type";

export function useModalUbicacionAcciones(
    open: boolean,
    ubicacion: Ubicacion | null
) {
    const [data, setData] = useState<Ubicacion | null>(null);

    useEffect(() => {
        setData(ubicacion);
    }, [ubicacion]);

  // DRAG
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const dragging = useRef(false);
    const offset = useRef({ x: 0, y: 0 });

    const handleMouseDown = (e: React.MouseEvent) => {
    dragging.current = true;
    offset.current = { x: e.clientX - position.x, y: e.clientY - position.y };
    };

    const handleMouseMove = (e: MouseEvent) => {
    if (!dragging.current) return;
    setPosition({ x: e.clientX - offset.current.x, y: e.clientY - offset.current.y });
    };

    const handleMouseUp = () => {
    dragging.current = false;
    };

    useEffect(() => {
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);
    return () => {
        window.removeEventListener("mousemove", handleMouseMove);
        window.removeEventListener("mouseup", handleMouseUp);
    };
    }, []);

    const toggleEstado = () => {
    if (!data) return;
    setData({ ...data, estado: data.estado === "activo" ? "inactivo" : "activo" });
    };

    return { data, setData, position, handleMouseDown, toggleEstado };
}