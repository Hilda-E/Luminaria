
export interface Delete {
    open: boolean
    mensaje?: string
    onConfirm: () => void
    onClose: () => void
}

export interface Confirm {
    open: boolean
    mensaje: string
    onConfirm: () => void
    onClose: () => void
}