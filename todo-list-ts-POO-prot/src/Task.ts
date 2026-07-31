import { EstadoTarea, DificultadTarea, ITarea } from './types';

// Interfaz para el constructor con soporte 'new'
export interface TaskConstructor {
  new (
    titulo: string,
    descripcion?: string,
    estado?: EstadoTarea,
    dificultad?: DificultadTarea,
    vencimiento?: string
  ): ITarea;
}

// Función constructora tradicional
export const Task = function (
  this: ITarea,
  titulo: string,
  descripcion: string = "",
  estado: EstadoTarea = "Pendiente",
  dificultad: DificultadTarea = "Fácil",
  vencimiento: string = "Sin Datos"
) {
  this.titulo = titulo || "";
  this.descripcion = descripcion || "";
  this.estado = estado;
  this.dificultad = dificultad;
  this.vencimiento = vencimiento;

  const ahora = new Date();
  this.creacion = ahora.toLocaleString("es-ES", { dateStyle: "short", timeStyle: "short" });
  this.ultimaEdicion = this.creacion;
} as unknown as TaskConstructor;

// Asignación de método al prototipo
Task.prototype.mostrarDetalle = function (this: ITarea): void {
  console.log("====================================");
  console.log(`Título:         ${this.titulo}`);
  console.log(`Descripción:    ${this.descripcion || "Sin Descripción"}`);
  console.log(`Estado:         ${this.estado}`);
  console.log(`Dificultad:     ${this.dificultad}`);
  console.log(`Vencimiento:    ${this.vencimiento}`);
  console.log(`Creación:       ${this.creacion}`);
  console.log(`Última edición: ${this.ultimaEdicion}`);
  console.log("====================================");
};