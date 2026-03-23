export interface Props {
open: boolean
nombre: string
color: string
onChangeNombre: (v:string)=>void
onChangeColor: (v:string)=>void
onClose: ()=>void
onGuardar: ()=>void
onEliminar?: () => void
modo: "crear" | "editar"
}