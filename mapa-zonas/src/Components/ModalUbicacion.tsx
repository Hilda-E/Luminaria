import type { PropsModalUbicacion } from "../Types/ModalesUbicacion.type";
import { useModalUbicacion } from "../Hooks/UseModalUbicacion";

export default function ModalUbicacion({
  open,
  ubicacion,
  onChange,
  onClose,
  onGuardar
}: PropsModalUbicacion) {

  const { offset, handleMouseDown } = useModalUbicacion(ubicacion);

  if (!open || !ubicacion) return null;

  return (
    <div
      className="fixed bg-white p-4 rounded shadow w-80 z-50"
      style={{ left: 200 + offset.x, top: 150 + offset.y }}
      onMouseDown={handleMouseDown}
    >
      <h2 className="text-2xl font-bold mb-4 text-blue-900 cursor-pointer">
        Detalles de la Ubicación
      </h2>

      <input
        className="w-full border p-2 mb-4 rounded text-xl font-medium"
        placeholder="Nombre"
        value={ubicacion.nombre}
        onChange={(e) => onChange({ ...ubicacion, nombre: e.target.value })}
      />

      <textarea
        className="w-full border p-2 mb-4 rounded text-xl font-medium"
        placeholder="Descripción"
        value={ubicacion.descripcion}
        onChange={(e) => onChange({ ...ubicacion, descripcion: e.target.value })}
      />

      <div className="flex justify-end gap-2">
        <button
          className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-200 text-lg"
          onClick={onClose}
        >
          Cancelar
        </button>

        <button
          className="px-4 py-2 bg-[#68a4ec] text-white rounded hover:bg-[#88b3e8] text-lg"
          onClick={onGuardar}
        >
          Guardar
        </button>
      </div>
    </div>
  );
}