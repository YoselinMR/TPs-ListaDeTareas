import readline from 'readline-sync';
import { Tarea, ListaTareas, EstadoTarea, DificultadTarea } from './types';
import { esFechaValida } from './utils';

readline.setDefaultOptions({ encoding: 'utf8' });

export const pausar = (): void => {
  readline.question("\nPresiona cualquier tecla para continuar...");
};

export const leerTexto = (mensaje: string): string => readline.question(mensaje);

// Recursión pura de I/O para validar lecturas sustituyendo el bucle while
export const solicitarLecturaValida = <T>(
  mensaje: string,
  esValido: (input: string) => boolean,
  transformar: (input: string) => T,
  mensajeError: string
): T => {
  const input = leerTexto(mensaje);
  if (esValido(input)) {
    return transformar(input);
  }
  console.log(`-> ${mensajeError}`);
  return solicitarLecturaValida(mensaje, esValido, transformar, mensajeError);
};

// Impresión formateada
export const mostrarDetalleTarea = (tarea: Tarea): void => {
  console.log("====================================");
  console.log(`Título:         ${tarea.titulo}`);
  console.log(`Descripción:    ${tarea.descripcion || "Sin Descripción"}`);
  console.log(`Estado:         ${tarea.estado}`);
  console.log(`Dificultad:     ${tarea.dificultad}`);
  console.log(`Vencimiento:    ${tarea.vencimiento}`);
  console.log(`Creación:       ${tarea.creacion}`);
  console.log(`Última edición: ${tarea.ultimaEdicion}`);
  console.log("====================================");
};

// Formateador recursivo para listar tareas
export const imprimirLista = (lista: ListaTareas, index: number = 0): void => {
  if (index >= lista.length) return;
  console.log(`[${index + 1}] ${lista[index].titulo}`);
  imprimirLista(lista, index + 1);
};