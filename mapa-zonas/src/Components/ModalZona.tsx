import { useState } from "react";
import { useDrag } from "../Hooks/UseModalZona";
import type { Props } from "../Types/ModalZona.type";

export default function ModalZona({
    open,
    nombre,
    color,
    onChangeNombre,
    onChangeColor,
    onClose,
    onGuardar,
    modo
}: Props) {

    const { pos, handleMouseDown, handleMouseMove, handleMouseUp } = useDrag();

    const [error, setError] = useState("");

    // Limpiar error al cerrar
    const handleClose = () => {
    setError("");
    onClose();
};

    const handleGuardar = () => {
        if (!nombre.trim()) {
            setError("El nombre es obligatorio");
            return;
        }

        setError("");
        onGuardar();
        };

        if (!open) return null;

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
            {modo === "crear" ? "Crear zona" : "Editar zona"}
        </h2>

        <label className="block text-xl mb-1">Nombre</label>
        <input
            value={nombre}
            onChange={(e) => {
                onChangeNombre(e.target.value);
                if (error) setError("");
            }}
            className="border w-full p-2 text-xl"
        />

        {error && (
            <p className="text-red-600 text-sm mt-1 mb-2">
                {error}
            </p>
        )}

        <label className="block text-xl mb-1">Color</label>
        <input
            type="color"
            value={color}
            onChange={(e) => onChangeColor(e.target.value)}
            className="w-full h-12 mb-4"
        />

        <div className="flex justify-end gap-2">
            <button
onClick={handleClose}
            className="px-3 py-1 bg-gray-300 hover:bg-gray-200 rounded text-lg"
            >
            Cancelar
            </button>
            <button
            onClick={handleGuardar}
            className="px-3 py-1 bg-[#68a4ec] text-white rounded hover:bg-[#88b3e8] text-lg"
            >
            Guardar
            </button>
        </div>
        </div>
    </div>
    );
}