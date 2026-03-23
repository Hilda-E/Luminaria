import type { Ubicacion } from "./Ubicacion.type";

export interface Props {
    open: boolean;
    ubicacion: Ubicacion | null;
    onClose: () => void;
    onEliminar: (id: number) => void;
    onGuardar: (ubicacion: Ubicacion) => void;
}

export interface PropsModalUbicacion {
    open: boolean;
    ubicacion: Ubicacion | null;
    onChange: (ubicacion: Ubicacion) => void;
    onClose: () => void;
    onGuardar: () => void;
}