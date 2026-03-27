import type { Confirm } from "../Types/Delete-Confirm.type"
import { useMovimiento } from "../Hooks/UseMoverModal"

export default function ConfirmModal({
  open,
  mensaje,
  onConfirm,
  onClose
}: Confirm) {

  const { pos, handleMouseDown, handleMouseMove, handleMouseUp } = useMovimiento()

  if (!open) return null

  return (
    <div
      className="fixed inset-0 flex items-center justify-center z-50"
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
    >
      <div
        className="bg-white p-6 rounded shadow w-80 absolute"
        style={{ transform: `translate(${pos.x}px,${pos.y}px)` }}
      >

        <h2
          className="text-2xl font-bold mb-4 text-blue-900 cursor-pointer"
          onMouseDown={handleMouseDown}
        >
          Edición
        </h2>

        <p className="mb-4 text-justify text-xl font-medium">{mensaje}</p>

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