"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.pausar = pausar;
exports.leerTexto = leerTexto;
exports.obtenerEmojiDificultad = obtenerEmojiDificultad;
exports.esFechaValida = esFechaValida;
exports.obtenerFechaActualFormateada = obtenerFechaActualFormateada;
const readline_sync_1 = __importDefault(require("readline-sync"));
// Asegura codificación UTF-8
readline_sync_1.default.setDefaultOptions({ encoding: 'utf8' });
function pausar() {
    readline_sync_1.default.question("\nPresiona cualquier tecla para continuar...");
}
function leerTexto(mensaje) {
    return readline_sync_1.default.question(mensaje);
}
// Representación visual de la dificultad mediante estrellas
function obtenerEmojiDificultad(dificultad) {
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
function esFechaValida(fechaStr) {
    if (!fechaStr || fechaStr.trim() === "")
        return true;
    const partes = fechaStr.split('/');
    if (partes.length !== 3)
        return false;
    const dia = parseInt(partes[0], 10);
    const mes = parseInt(partes[1], 10);
    const anio = parseInt(partes[2], 10);
    if (isNaN(dia) || isNaN(mes) || isNaN(anio))
        return false;
    if (mes < 1 || mes > 12)
        return false;
    if (dia < 1 || dia > 31)
        return false;
    const fechaObjeto = new Date(anio, mes - 1, dia);
    return (fechaObjeto.getFullYear() === anio &&
        fechaObjeto.getMonth() === mes - 1 &&
        fechaObjeto.getDate() === dia);
}
function obtenerFechaActualFormateada() {
    return new Date().toLocaleString("es-ES", {
        dateStyle: "short",
        timeStyle: "short"
    });
}
