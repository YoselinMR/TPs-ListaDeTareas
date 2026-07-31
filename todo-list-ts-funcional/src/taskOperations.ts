import { Tarea, ListaTareas, EstadoTarea, DificultadTarea } from './types';

// Constructor puro e inmutable de Tareas
export const crearTarea = (
  titulo: string,
  descripcion: string = "",
  estado: EstadoTarea = "Pendiente",
  dificultad: DificultadTarea = "Fácil",
  vencimiento: string = "Sin Datos",
  fechaActual: string = new Date().toLocaleString("es-ES")
): Tarea =>
  Object.freeze({
    titulo,
    descripcion,
    estado,
    dificultad,
    vencimiento,
    creacion: fechaActual,
    ultimaEdicion: fechaActual
  });

// Agregar tarea retornando una nueva colección sin mutar la previa
export const agregarTarea = (lista: ListaTareas, nuevaTarea: Tarea): ListaTareas =>
  Object.freeze([...lista, nuevaTarea]);

// Filtrar por estado
export const obtenerPorEstado = (lista: ListaTareas, estado: EstadoTarea): ListaTareas =>
  lista.filter((t) => t.estado.toLowerCase() === estado.toLowerCase());

// Buscar por título
export const buscarPorTitulo = (lista: ListaTareas, criterio: string): ListaTareas => {
  const termino = criterio.toLowerCase().trim();
  return lista.filter((t) => t.titulo.toLowerCase().includes(termino));
};

// Actualizar tarea (crea una nueva versión inmutable)
export const actualizarTarea = (
  tareaOriginal: Tarea,
  cambios: Partial<Tarea>,
  fechaActual: string
): Tarea =>
  Object.freeze({
    ...tareaOriginal,
    ...cambios,
    ultimaEdicion: fechaActual
  });

// Reemplazar tarea en la lista de forma pura
export const reemplazarTareaEnLista = (
  lista: ListaTareas,
  tareaAntigua: Tarea,
  tareaNueva: Tarea
): ListaTareas =>
  lista.map((t) => (t === tareaAntigua ? tareaNueva : t));

// Composición de Funciones (Bonus)
export const pipe = <T>(...fns: Array<(arg: T) => T>) => (inicial: T): T =>
  fns.reduce((acc, fn) => fn(acc), inicial);