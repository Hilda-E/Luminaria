import { useState } from "react"

export function useMovimiento() {
    const [pos, setPos] = useState({ x: 0, y: 0 })
    const [drag, setDrag] = useState(false)
    const [offset, setOffset] = useState({ x: 0, y: 0 })

    const handleMouseDown = (e: React.MouseEvent) => {
    setDrag(true)
    setOffset({
        x: e.clientX - pos.x,
        y: e.clientY - pos.y
    })
    }

    const handleMouseMove = (e: React.MouseEvent) => {
    if (!drag) return
    setPos({
        x: e.clientX - offset.x,
        y: e.clientY - offset.y
    })
    }

    const handleMouseUp = () => setDrag(false)

    return {
    pos,
    handleMouseDown,
    handleMouseMove,
    handleMouseUp
    }
}