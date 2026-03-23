import { useState, useRef } from "react";

export function useDrag() {
    const [pos, setPos] = useState({ x: 0, y: 0 });
    const dragging = useRef(false);
    const offset = useRef({ x: 0, y: 0 });

    const handleMouseDown = (e: React.MouseEvent) => {
    dragging.current = true;
    offset.current = {
        x: e.clientX - pos.x,
        y: e.clientY - pos.y,
    };
    };

    const handleMouseMove = (e: React.MouseEvent) => {
    if (!dragging.current) return;
    setPos({
        x: e.clientX - offset.current.x,
        y: e.clientY - offset.current.y,
    });
    };

    const handleMouseUp = () => {
    dragging.current = false;
    };

    return { pos, handleMouseDown, handleMouseMove, handleMouseUp };
}