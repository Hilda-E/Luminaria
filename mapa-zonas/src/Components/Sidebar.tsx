import type { Props } from "../Types/Sidebar.type";

export default function Sidebar({ setModo, open, setOpen }: Props) {
    const fijo = false;

    return (
        <div
            className={`fixed top-0 left-0 h-screen w-64 bg-white text-black p-6 border-r border-gray-400 transform transition-transform duration-300 z-90 ${
                fijo ? "translate-x-0" : open ? "translate-x-0" : "-translate-x-full"
            }`}
        >
            {/* HEADER */}
            <div className="flex items-center justify-between mb-4">
                <img src="/map.png" alt="Luminaria" className="w-8 h-8" />
                <h2 className="text-2xl font-bold">Luminaria</h2>
                {!fijo && (
                    <button
                        onClick={() => setOpen(false)}
                        className="p-2 rounded hover:bg-gray-100 -mr-2"
                        title="Cerrar"
                    >
                        <svg
                            viewBox="0 0 24 24"
                            className="w-5 h-5"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                        >
                            <line x1="6" y1="6" x2="18" y2="18" />
                            <line x1="6" y1="18" x2="18" y2="6" />
                        </svg>
                    </button>
                )}
            </div>

            <div className="border-b border-gray-300 -mx-6 mb-4"></div>

            {/* BOTONES */}
            <button
                className="w-full flex items-center gap-3 p-2 mb-3 rounded hover:bg-gray-100 text-[18px]"
                onClick={() => {
                    setModo("ver");
                    if (!fijo) setOpen(false);
                }}
            >
                <img src="/map (1).png" alt="mapa" className="h-5 w-5" />
                Mapa
            </button>

            <button
                className="w-full flex items-center gap-3 p-2 mb-3 rounded hover:bg-gray-100 text-[18px]"
                onClick={() => {
                    setModo("crearzona");
                    if (!fijo) setOpen(false);
                }}
            >
                <svg
                    viewBox="0 0 24 24"
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeDasharray="4 2"
                >
                    <rect x="4" y="4" width="16" height="16" rx="1" />
                </svg>
                Crear zona
            </button>

            <button
                className="w-full flex items-center gap-3 p-2 rounded hover:bg-gray-100 text-[18px]"
                onClick={() => {
                    setModo("crearUbicacion");
                    if (!fijo) setOpen(false);
                }}
            >
                <svg
                    viewBox="0 0 24 24"
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                >
                    <path d="M12 22s7-6 7-11a7 7 0 1 0-14 0c0 5 7 11 7 11z" />
                    <circle cx="12" cy="11" r="3" />
                </svg>
                Ubicación
            </button>
        </div>
    );
}