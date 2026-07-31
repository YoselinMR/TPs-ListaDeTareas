export type EstadoTarea = "Pendiente" | "En curso" | "Terminada" | "Cancelada";
export type DificultadTarea = "Fácil" | "Medio" | "Difícil";

export interface ITarea {
  titulo: string;
  descripcion: string;
  estado: EstadoTarea;
  dificultad: DificultadTarea;
  vencimiento: string;
  creacion: string;
  ultimaEdicion: string;
  mostrarDetalle(): void;
}