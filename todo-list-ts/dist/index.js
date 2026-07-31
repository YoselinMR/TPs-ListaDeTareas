"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const taskManager_1 = require("./src/taskManager");
const utils_1 = require("./src/utils");
let nombreUsuario = "Usuario";
function iniciarApp() {
    console.clear();
    console.log("====================================");
    const entradaNombre = (0, utils_1.leerTexto)("Por favor, ingresa tu nombre: ").trim();
    if (entradaNombre) {
        nombreUsuario = entradaNombre;
    }
    menuPrincipal();
}
function menuPrincipal() {
    let salir = false;
    while (!salir) {
        console.clear();
        console.log("¡Hola " + nombreUsuario + "!\n");
        console.log("¿Qué deseas hacer?");
        console.log("[1] Ver Mis Tareas.");
        console.log("[2] Buscar una Tarea.");
        console.log("[3] Agregar una Tarea.");
        console.log("[0] Salir.\n");
        const opcion = (0, utils_1.leerTexto)("> ");
        switch (opcion) {
            case "1":
                menuVerMisTareas();
                break;
            case "2":
                menuBuscarTarea();
                break;
            case "3":
            case "4":
                menuAgregarTarea();
                break;
            case "0":
                salir = true;
                console.log("\n¡Hasta luego, " + nombreUsuario + "!");
                break;
            default:
                console.log("\nOpción inválida. Intenta de nuevo.");
                (0, utils_1.pausar)();
        }
    }
}
function menuVerMisTareas() {
    console.clear();
    console.log("¿Qué tareas deseas ver?\n");
    console.log("[1] Todas");
    console.log("[2] Pendientes");
    console.log("[3] En curso");
    console.log("[4] Terminadas");
    console.log("[0] Volver\n");
    const opcion = (0, utils_1.leerTexto)("> ");
    let lista = [];
    switch (opcion) {
        case "1":
            lista = (0, taskManager_1.obtenerTodasLasTareas)();
            break;
        case "2":
            lista = (0, taskManager_1.obtenerTareasPorEstado)("Pendiente");
            break;
        case "3":
            lista = (0, taskManager_1.obtenerTareasPorEstado)("En curso");
            break;
        case "4":
            lista = (0, taskManager_1.obtenerTareasPorEstado)("Terminada");
            break;
        case "0":
            return;
        default:
            console.log("\nOpción inválida.");
            (0, utils_1.pausar)();
            return;
    }
    listarTareas(lista, "Estas son tus tareas:");
}
function listarTareas(lista, encabezado) {
    console.clear();
    console.log(encabezado + "\n");
    if (lista.length === 0) {
        console.log("No hay tareas registradas en esta sección.");
        (0, utils_1.pausar)();
        return;
    }
    lista.forEach((tarea, index) => {
        console.log("[" + (index + 1) + "] " + tarea.titulo);
    });
    console.log("\n¿Deseas ver los detalles de alguna?");
    console.log("Introduce el número para verla o 0 para volver.");
    const seleccion = (0, utils_1.leerTexto)("> ");
    const num = parseInt(seleccion, 10);
    if (num > 0 && num <= lista.length) {
        menuDetallesTarea(lista[num - 1]);
    }
}
function menuDetallesTarea(tarea) {
    console.clear();
    (0, taskManager_1.imprimirDetalleTarea)(tarea);
    console.log("Si deseas editarla, presiona E, o presiona 0 para volver.");
    const opcion = (0, utils_1.leerTexto)("> ");
    if (opcion.toUpperCase() === "E") {
        menuEditarTarea(tarea);
    }
}
function menuEditarTarea(tarea) {
    console.clear();
    console.log("Estás editando la tarea: \"" + tarea.titulo + "\".\n");
    console.log("- Si deseas mantener los valores de un atributo, simplemente déjalo en blanco.");
    console.log("- Si deseas dejar en blanco un atributo opcional, escribe un espacio.\n");
    // 1. Descripción
    const desc = (0, utils_1.leerTexto)("1. Ingresa la descripción: ");
    if (desc === " ")
        tarea.descripcion = "";
    else if (desc.trim() !== "")
        tarea.descripcion = desc;
    // 2. Estado
    const estInput = (0, utils_1.leerTexto)("2. Estado ([P]endiente / [E]n curso / [T]erminada / [C]ancelada): ");
    const mapaEstado = { P: "Pendiente", E: "En curso", T: "Terminada", C: "Cancelada" };
    const nuevoEstado = mapaEstado[estInput.toUpperCase()];
    if (nuevoEstado) {
        tarea.estado = nuevoEstado;
    }
    // 3. Dificultad
    const difInput = (0, utils_1.leerTexto)("3. Dificultad ([1] Fácil / [2] Medio / [3] Difícil): ");
    const mapaDificultad = { "1": "Fácil", "2": "Medio", "3": "Difícil" };
    const nuevaDificultad = mapaDificultad[difInput];
    if (nuevaDificultad) {
        tarea.dificultad = nuevaDificultad;
    }
    // 4. Vencimiento con validación
    let fechaValida = false;
    while (!fechaValida) {
        const venc = (0, utils_1.leerTexto)("4. Vencimiento (DD/MM/YYYY): ");
        if (venc === " ") {
            tarea.vencimiento = "Sin Datos";
            fechaValida = true;
        }
        else if (venc.trim() === "") {
            fechaValida = true;
        }
        else if ((0, utils_1.esFechaValida)(venc)) {
            tarea.vencimiento = venc;
            fechaValida = true;
        }
        else {
            console.log("-> Fecha inválida. Ingresa una fecha válida (ejemplo: 25/12/2025) o déjalo en blanco.");
        }
    }
    // Actualizar fecha de edición
    tarea.ultimaEdicion = (0, utils_1.obtenerFechaActualFormateada)();
    console.log("\n¡Datos guardados!");
    (0, utils_1.pausar)();
}
function menuBuscarTarea() {
    console.clear();
    console.log("Introduce el título de una Tarea para buscarla:");
    const clave = (0, utils_1.leerTexto)("> ");
    const resultados = (0, taskManager_1.buscarTareasPorTitulo)(clave);
    if (resultados.length > 0) {
        listarTareas(resultados, "Estas son las tareas relacionadas:");
    }
    else {
        console.log("\nNo hay tareas relacionadas con la búsqueda.");
        (0, utils_1.pausar)();
    }
}
function menuAgregarTarea() {
    console.clear();
    console.log("Estás creando una nueva tarea.\n");
    // 1. Título (Obligatorio)
    let titulo = "";
    while (!titulo.trim()) {
        titulo = (0, utils_1.leerTexto)("1. Ingresa el Título (Obligatorio): ");
        if (!titulo.trim()) {
            console.log("-> El título no puede estar vacío. Por favor ingresa un título válido.");
        }
    }
    // 2. Descripción (Opcional)
    const descripcion = (0, utils_1.leerTexto)("2. Ingresa la descripción (Opcional): ");
    // 3. Estado (Por defecto Pendiente)
    const estInput = (0, utils_1.leerTexto)("3. Estado ([P]endiente / [E]n curso / [T]erminada / [C]ancelada) [Por defecto: P]: ");
    const mapaEstado = { P: "Pendiente", E: "En curso", T: "Terminada", C: "Cancelada" };
    const estado = mapaEstado[estInput.toUpperCase()] || "Pendiente";
    // 4. Dificultad (Por defecto Fácil)
    const difInput = (0, utils_1.leerTexto)("4. Dificultad ([1] Fácil / [2] Medio / [3] Difícil) [Por defecto: 1]: ");
    const mapaDificultad = { "1": "Fácil", "2": "Medio", "3": "Difícil" };
    const dificultad = mapaDificultad[difInput] || "Fácil";
    // 5. Vencimiento (Opcional con validación de fecha)
    let vencimiento = "Sin Datos";
    let fechaValida = false;
    while (!fechaValida) {
        const vencInput = (0, utils_1.leerTexto)("5. Vencimiento (DD/MM/YYYY) [Opcional]: ");
        if (!vencInput.trim()) {
            fechaValida = true;
        }
        else if ((0, utils_1.esFechaValida)(vencInput)) {
            vencimiento = vencInput;
            fechaValida = true;
        }
        else {
            console.log("-> Fecha inválida. Ingresa un día y mes reales (ejemplo: 15/08/2025).");
        }
    }
    // Crear e insertar la tarea
    (0, taskManager_1.crearTarea)(titulo, descripcion, estado, dificultad, vencimiento);
    console.log("\n¡Datos guardados!");
    (0, utils_1.pausar)();
}
// Iniciar aplicación
iniciarApp();
