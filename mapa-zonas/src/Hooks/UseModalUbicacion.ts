import { useState } from "react";
import type { Ubicacion } from "../Types/Ubicacion.type";

export function useModalUbicacion(ubicacion: Ubicacion | null) {
    const [offset, setOffset] = useState({ x: 0, y: 0 });

    const handleMouseDown = (e: React.MouseEvent) => {
    if (!ubicacion) return;

    const startX = e.clientX - offset.x;
    const startY = e.clientY - offset.y;

    const onMouseMove = (moveEvent: MouseEvent) => {
        setOffset({
            x: moveEvent.clientX - startX,
            y: moveEvent.clientY - startY,
        });
    };

    const onMouseUp = () => {
        window.removeEventListener("mousemove", onMouseMove);
        window.removeEventListener("mouseup", onMouseUp);
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
    };

    return { offset, handleMouseDown };
}