import type { Props } from "../Types/ModalesUbicacion.type";
import { useModalUbicacionAcciones } from "../Hooks/UseModalUbicacionAcciones";

export default function ModalUbicacionAcciones({
  open,
  ubicacion,
  onClose,
  onEliminar,
  onGuardar
}: Props) {

  const { data, setData, position, handleMouseDown, toggleEstado } =
    useModalUbicacionAcciones(open, ubicacion);

  if (!open || !data) return null;

  const handleGuardar = () => {
    onGuardar(data);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50">
      <div
        style={{ transform: `translate(${position.x}px, ${position.y}px)` }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
      >
        <div className="bg-white rounded-2xl shadow-2xl w-90 p-6 animate-fadeIn">

          {/* HEADER (DRAG) */}
          <div onMouseDown={handleMouseDown} className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold mb-2 text-blue-900 cursor-pointer">
              Editar ubicación
            </h2>
            <div className="flex items-center gap-2">
              <button
                onClick={() => { onEliminar(data.id!); onClose(); }}
                className="p-1 rounded-lg text-gray-400 hover:text-red-400 transition mb-6"
                title="Eliminar"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 7h12M9 7V5h6v2m-7 0h8l-1 12H9L8 7z" />
                </svg>
              </button>

              <button
                onClick={onClose}
                className="text-gray-400 hover:text-gray-600 text-lg mb-6"
                title="Cerrar"
              >
                ✕
              </button>
            </div>
          </div>

          {/* INPUT NOMBRE */}
          <div className="mb-4">
            <label className="text-xl text-gray-500 mb-2 block font-medium">Nombre</label>
            <input
              className="w-full text-xl border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 p-2 rounded-lg outline-none"
              value={data.nombre}
              onChange={(e) => setData({ ...data, nombre: e.target.value })}
            />
          </div>

          {/* DESCRIPCIÓN */}
          <div className="mb-4">
            <label className="text-gray-500 mb-1 block text-xl font-semibold">Descripción</label>
            <textarea
              rows={3}
              className="w-full border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 p-2 rounded-lg text-xl outline-none resize-none"
              value={data.descripcion ?? ""}
              onChange={(e) => setData({ ...data, descripcion: e.target.value })}
            />
          </div>

          {/* SWITCH ESTADO */}
          <div className="flex items-center justify-end mb-6">
            <span className="text-xl text-gray-700 pr-4">Activo</span>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                className="sr-only peer"
                checked={data.estado === "activo"}
                onChange={toggleEstado}
              />
              <div className="w-11 h-6 bg-gray-300 rounded-full peer-checked:bg-blue-500 transition-colors"></div>
              <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full shadow-md transition-transform peer-checked:translate-x-5"></div>
            </label>
          </div>

          {/* BOTONES */}
          <div className="flex justify-end gap-2">
            <button
              className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-200 text-lg"
              onClick={onClose}
            >
              Cancelar
            </button>
            <button
              className="px-4 py-2 bg-[#68a4ec] text-white rounded hover:bg-[#88b3e8] text-lg"
              onClick={handleGuardar}
            >
              Guardar
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}