import { Tarea, EstadoTarea, DificultadTarea } from './types';
import { obtenerFechaActualFormateada, obtenerEmojiDificultad } from './utils';

// Estado global de la lista de tareas (estructura mutable)
let listaTareas: Tarea[] = [];
let contadorId: number = 1;

export function crearTarea(
  titulo: string,
  descripcion: string = "",
  estado: EstadoTarea = "Pendiente",
  dificultad: DificultadTarea = "Fácil",
  vencimiento: string = "Sin Datos"
): Tarea {
  const fechaCreacion = obtenerFechaActualFormateada();
  
  const nuevaTarea: Tarea = {
    id: contadorId++,
    titulo: titulo.trim(),
    descripcion: descripcion.trim(),
    estado: estado || "Pendiente",
    dificultad: dificultad || "Fácil",
    vencimiento: vencimiento.trim() || "Sin Datos",
    creacion: fechaCreacion,
    ultimaEdicion: fechaCreacion
  };

  listaTareas.push(nuevaTarea);
  return nuevaTarea;
}

export function obtenerTodasLasTareas(): Tarea[] {
  return listaTareas;
}

export function obtenerTareasPorEstado(estado: EstadoTarea): Tarea[] {
  return listaTareas.filter(t => t.estado.toLowerCase() === estado.toLowerCase());
}

export function buscarTareasPorTitulo(clave: string): Tarea[] {
  return listaTareas.filter(t => t.titulo.toLowerCase().includes(clave.toLowerCase()));
}

export function imprimirDetalleTarea(tarea: Tarea): void {
  console.log("\nEsta es la tarea que elegiste.\n");
  console.log(`${tarea.titulo}`);
  console.log(`${tarea.descripcion || "Sin Descripción"}\n`);
  console.log(`Estado:       ${tarea.estado}`);
  console.log(`Dificultad:   ${obtenerEmojiDificultad(tarea.dificultad)}`);
  console.log(`Vencimiento:  ${tarea.vencimiento}`);
  console.log(`Creación:     ${tarea.creacion}`);
  console.log(`Últ. Edición: ${tarea.ultimaEdicion}\n`);
}