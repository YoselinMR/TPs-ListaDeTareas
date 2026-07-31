import readline from 'readline-sync';
import { DificultadTarea } from './types';

// Asegura codificación UTF-8
readline.setDefaultOptions({ encoding: 'utf8' });

export function pausar(): void {
  readline.question("\nPresiona cualquier tecla para continuar...");
}

export function leerTexto(mensaje: string): string {
  return readline.question(mensaje);
}

// Representación visual de la dificultad mediante estrellas
export function obtenerEmojiDificultad(dificultad: DificultadTarea): string {
  switch (dificultad) {
    case "Fácil":
      return "★☆☆ (Fácil)";
    case "Medio":
      return "★★☆ (Medio)";
    case "Difícil":
      return "★★★ (Difícil)";
    default:
      return "★☆☆ (Fácil)";
  }
}

// Validación de fechas reales en formato DD/MM/YYYY
export function esFechaValida(fechaStr: string): boolean {
  if (!fechaStr || fechaStr.trim() === "") return true;

  const partes = fechaStr.split('/');
  if (partes.length !== 3) return false;

  const dia = parseInt(partes[0], 10);
  const mes = parseInt(partes[1], 10);
  const anio = parseInt(partes[2], 10);

  if (isNaN(dia) || isNaN(mes) || isNaN(anio)) return false;
  if (mes < 1 || mes > 12) return false;
  if (dia < 1 || dia > 31) return false;

  const fechaObjeto = new Date(anio, mes - 1, dia);
  return (
    fechaObjeto.getFullYear() === anio &&
    fechaObjeto.getMonth() === mes - 1 &&
    fechaObjeto.getDate() === dia
  );
}

export function obtenerFechaActualFormateada(): string {
  return new Date().toLocaleString("es-ES", {
    dateStyle: "short",
    timeStyle: "short"
  });
}