export type EstadoTarea = "Pendiente" | "En curso" | "Terminada" | "Cancelada";
export type DificultadTarea = "Fácil" | "Medio" | "Difícil";

export interface Tarea {
  readonly titulo: string;
  readonly descripcion: string;
  readonly estado: EstadoTarea;
  readonly dificultad: DificultadTarea;
  readonly vencimiento: string;
  readonly creacion: string;
  readonly ultimaEdicion: string;
}

// Tipo inmutable para la lista de tareas
export type ListaTareas = ReadonlyArray<Tarea>;