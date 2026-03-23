import { useState } from "react"
import type { Confirm } from "../Types/Delete-Confirm.type"

export default function ConfirmModal({
  open,
  mensaje,
  onConfirm,
  onClose
}: Confirm) {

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

  const handleMouseUp = () => {
    setDrag(false)
  }

  if (!open) return null

  return (
    <div
      className="fixed inset-0 flex items-center justify-center z-50"
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
    >
      <div
        className="bg-white p-6 rounded shadow w-80 absolute"
        style={{
          transform: `translate(${pos.x}px,${pos.y}px)`
        }}
      >

        <h2
          className="text-2xl font-bold mb-4 text-blue-900 cursor-pointer"
          onMouseDown={handleMouseDown}
        >
          Edición
        </h2>

        <p className="mb-4 text-justify text-xl font-medium">
          {mensaje}
        </p>

        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-200 text-lg"
          >
            Cancelar
          </button>

          <button
            onClick={onConfirm}
            className="px-4 py-2 bg-[#68a4ec] text-white rounded hover:bg-[#88b3e8] text-lg"
          >
            Confirmar
          </button>
        </div>

      </div>
    </div>
  )
}