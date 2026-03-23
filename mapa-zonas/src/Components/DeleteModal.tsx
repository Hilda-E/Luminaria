import { useState } from "react"
import type { Delete } from "../Types/Delete-Confirm.type"

export default function DeleteModal({
  open,
  mensaje = "¿Seguro que deseas eliminar?",
  onConfirm,
  onClose
}: Delete) {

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
        className="bg-white p-6 rounded shadow w-96 absolute"
        style={{
          transform: `translate(${pos.x}px,${pos.y}px)`
        }}
      >

        <h2
          className="text-2xl font-bold mb-4 text-blue-900 cursor-pointer"
          onMouseDown={handleMouseDown}
        >
          Confirmar eliminación
        </h2>

        <p className="mb-4 text-justify text-xl font-medium mt-5">
          {mensaje}
        </p>

        <div className="flex justify-end gap-4 mt-6">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-200 text-lg"
          >
            Cancelar
          </button>

          <button
            onClick={onConfirm}
            className="px-4 py-2 bg-[#68a4ec] hover:bg-[#88b3e8] text-lg text-white rounded"
          >
            Eliminar
          </button>
        </div>

      </div>
    </div>
  )
}