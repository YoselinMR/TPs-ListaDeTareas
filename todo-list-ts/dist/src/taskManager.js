"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.crearTarea = crearTarea;
exports.obtenerTodasLasTareas = obtenerTodasLasTareas;
exports.obtenerTareasPorEstado = obtenerTareasPorEstado;
exports.buscarTareasPorTitulo = buscarTareasPorTitulo;
exports.imprimirDetalleTarea = imprimirDetalleTarea;
const utils_1 = require("./utils");
// Estado global de la lista de tareas (estructura mutable)
let listaTareas = [];
let contadorId = 1;
function crearTarea(titulo, descripcion = "", estado = "Pendiente", dificultad = "Fácil", vencimiento = "Sin Datos") {
    const fechaCreacion = (0, utils_1.obtenerFechaActualFormateada)();
    const nuevaTarea = {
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
function obtenerTodasLasTareas() {
    return listaTareas;
}
function obtenerTareasPorEstado(estado) {
    return listaTareas.filter(t => t.estado.toLowerCase() === estado.toLowerCase());
}
function buscarTareasPorTitulo(clave) {
    return listaTareas.filter(t => t.titulo.toLowerCase().includes(clave.toLowerCase()));
}
function imprimirDetalleTarea(tarea) {
    console.log("\nEsta es la tarea que elegiste.\n");
    console.log(`${tarea.titulo}`);
    console.log(`${tarea.descripcion || "Sin Descripción"}\n`);
    console.log(`Estado:       ${tarea.estado}`);
    console.log(`Dificultad:   ${(0, utils_1.obtenerEmojiDificultad)(tarea.dificultad)}`);
    console.log(`Vencimiento:  ${tarea.vencimiento}`);
    console.log(`Creación:     ${tarea.creacion}`);
    console.log(`Últ. Edición: ${tarea.ultimaEdicion}\n`);
}
