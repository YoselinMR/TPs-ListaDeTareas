export type EstadoTarea = "Pendiente" | "En curso" | "Terminada" | "Cancelada";
export type DificultadTarea = "Fácil" | "Medio" | "Difícil";

export interface Tarea {
  id: number;
  titulo: string;
  descripcion: string;
  estado: EstadoTarea;
  dificultad: DificultadTarea;
  vencimiento: string; // "DD/MM/YYYY" o "Sin Datos"
  creacion: string;    // "DD/MM/YYYY HH:MM"
  ultimaEdicion: string;
}