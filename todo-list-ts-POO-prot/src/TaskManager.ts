import { ITarea, EstadoTarea } from './types';

export interface ITaskManager {
  tareas: ITarea[];
  agregarTarea(tarea: ITarea): void;
  obtenerTodas(): ITarea[];
  obtenerPorEstado(estado: EstadoTarea): ITarea[];
  buscarPorTitulo(criterio: string): ITarea[];
}

export interface TaskManagerConstructor {
  new (): ITaskManager;
}

// Función constructora
export const TaskManager = function (this: ITaskManager) {
  this.tareas = [];
} as unknown as TaskManagerConstructor;

// Métodos agregados al Prototipo
TaskManager.prototype.agregarTarea = function (this: ITaskManager, tarea: ITarea): void {
  this.tareas.push(tarea);
};

TaskManager.prototype.obtenerTodas = function (this: ITaskManager): ITarea[] {
  return this.tareas;
};

TaskManager.prototype.obtenerPorEstado = function (this: ITaskManager, estado: EstadoTarea): ITarea[] {
  return this.tareas.filter((t: ITarea) => t.estado.toLowerCase() === estado.toLowerCase());
};

TaskManager.prototype.buscarPorTitulo = function (this: ITaskManager, criterio: string): ITarea[] {
  const termino = criterio.toLowerCase().trim();
  return this.tareas.filter((t: ITarea) => t.titulo.toLowerCase().includes(termino));
};