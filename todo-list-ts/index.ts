import { Tarea, EstadoTarea, DificultadTarea } from './src/types';
import {
  crearTarea,
  obtenerTodasLasTareas,
  obtenerTareasPorEstado,
  buscarTareasPorTitulo,
  imprimirDetalleTarea
} from './src/taskManager';
import {
  pausar,
  leerTexto,
  esFechaValida,
  obtenerFechaActualFormateada
} from './src/utils';

let nombreUsuario: string = "Usuario";

function iniciarApp(): void {
  console.clear();
  console.log("====================================");
  const entradaNombre = leerTexto("Por favor, ingresa tu nombre: ").trim();
  if (entradaNombre) {
    nombreUsuario = entradaNombre;
  }
  
  menuPrincipal();
}

function menuPrincipal(): void {
  let salir = false;

  while (!salir) {
    console.clear();
    console.log("¡Hola " + nombreUsuario + "!\n");
    console.log("¿Qué deseas hacer?");
    console.log("[1] Ver Mis Tareas.");
    console.log("[2] Buscar una Tarea.");
    console.log("[3] Agregar una Tarea.");
    console.log("[0] Salir.\n");

    const opcion = leerTexto("> ").trim();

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
        pausar();
    }
  }
}

function menuVerMisTareas(): void {
  console.clear();
  console.log("¿Qué tareas deseas ver?\n");
  console.log("[1] Todas");
  console.log("[2] Pendientes");
  console.log("[3] En curso");
  console.log("[4] Terminadas");
  console.log("[0] Volver\n");

  const opcion = leerTexto("> ").trim();
  let lista: Tarea[] = [];

  switch (opcion) {
    case "1":
      lista = obtenerTodasLasTareas();
      break;
    case "2":
      lista = obtenerTareasPorEstado("Pendiente");
      break;
    case "3":
      lista = obtenerTareasPorEstado("En curso");
      break;
    case "4":
      lista = obtenerTareasPorEstado("Terminada");
      break;
    case "0":
      return;
    default:
      console.log("\nOpción inválida.");
      pausar();
      return;
  }

  listarTareas(lista, "Estas son tus tareas:");
}

function listarTareas(lista: Tarea[], encabezado: string): void {
  console.clear();
  console.log(encabezado + "\n");

  if (lista.length === 0) {
    console.log("No hay tareas registradas en esta sección.");
    pausar();
    return;
  }

  lista.forEach((tarea, index) => {
    console.log("[" + (index + 1) + "] " + tarea.titulo);
  });

  console.log("\n¿Deseas ver los detalles de alguna?");
  
  let seleccionValida = false;
  while (!seleccionValida) {
    const seleccion = leerTexto("Introduce el número para verla o 0 para volver: ").trim();
    const num = parseInt(seleccion, 10);

    if (seleccion === "0") {
      seleccionValida = true;
      return;
    } else if (!isNaN(num) && num > 0 && num <= lista.length) {
      seleccionValida = true;
      menuDetallesTarea(lista[num - 1]);
    } else {
      console.log("-> Selección inválida. Ingrese un número entre 1 y " + lista.length + ", o 0 para volver.");
    }
  }
}

function menuDetallesTarea(tarea: Tarea): void {
  console.clear();
  imprimirDetalleTarea(tarea);

  let opcionValida = false;
  while (!opcionValida) {
    const opcion = leerTexto("Si deseas editarla, presiona E, o presiona 0 para volver: ").trim().toUpperCase();

    if (opcion === "E") {
      opcionValida = true;
      menuEditarTarea(tarea);
    } else if (opcion === "0") {
      opcionValida = true;
      return;
    } else {
      console.log("-> Opción inválida. Ingrese 'E' para editar o '0' para volver.");
    }
  }
}

function menuEditarTarea(tarea: Tarea): void {
  console.clear();
  console.log("Estás editando la tarea: \"" + tarea.titulo + "\".\n");
  console.log("- Si deseas mantener los valores de un atributo, simplemente déjalo en blanco.");
  console.log("- Si deseas dejar en blanco un atributo opcional, escribe un espacio.\n");

  // 1. Descripción
  const desc = leerTexto("1. Ingresa la descripción: ");
  if (desc === " ") tarea.descripcion = "";
  else if (desc.trim() !== "") tarea.descripcion = desc;

  // 2. Estado (Validación estricta)
  let estadoValido = false;
  const mapaEstado: Record<string, EstadoTarea> = { P: "Pendiente", E: "En curso", T: "Terminada", C: "Cancelada" };
  
  while (!estadoValido) {
    const estInput = leerTexto("2. Estado ([P]endiente / [E]n curso / [T]erminada / [C]ancelada): ").trim().toUpperCase();
    
    if (estInput === "") {
      estadoValido = true; // Mantiene el actual
    } else if (mapaEstado[estInput]) {
      tarea.estado = mapaEstado[estInput];
      estadoValido = true;
    } else {
      console.log("-> Entrada no válida. Debes ingresar una letra ([P], [E], [T], [C]) o dejarlo en blanco.");
    }
  }

  // 3. Dificultad (Validación estricta)
  let difValida = false;
  const mapaDificultad: Record<string, DificultadTarea> = { "1": "Fácil", "2": "Medio", "3": "Difícil" };

  while (!difValida) {
    const difInput = leerTexto("3. Dificultad ([1] Fácil / [2] Medio / [3] Difícil): ").trim();
    
    if (difInput === "") {
      difValida = true; // Mantiene el actual
    } else if (mapaDificultad[difInput]) {
      tarea.dificultad = mapaDificultad[difInput];
      difValida = true;
    } else {
      console.log("-> Entrada no válida. Debes ingresar un número (1, 2 o 3) o dejarlo en blanco.");
    }
  }

  // 4. Vencimiento con validación
  let fechaValida = false;
  while (!fechaValida) {
    const venc = leerTexto("4. Vencimiento (DD/MM/YYYY): ");
    if (venc === " ") {
      tarea.vencimiento = "Sin Datos";
      fechaValida = true;
    } else if (venc.trim() === "") {
      fechaValida = true;
    } else if (esFechaValida(venc)) {
      tarea.vencimiento = venc;
      fechaValida = true;
    } else {
      console.log("-> Fecha inválida. Ingresa una fecha válida (ejemplo: 25/12/2025) o déjalo en blanco.");
    }
  }

  // Actualizar fecha de edición
  tarea.ultimaEdicion = obtenerFechaActualFormateada();

  console.log("\n¡Datos guardados!");
  pausar();
}

function menuBuscarTarea(): void {
  console.clear();
  console.log("Introduce el título de una Tarea para buscarla:");
  const clave = leerTexto("> ");

  const resultados = buscarTareasPorTitulo(clave);

  if (resultados.length > 0) {
    listarTareas(resultados, "Estas son las tareas relacionadas:");
  } else {
    console.log("\nNo hay tareas relacionadas con la búsqueda.");
    pausar();
  }
}

function menuAgregarTarea(): void {
  console.clear();
  console.log("Estás creando una nueva tarea.\n");

  // 1. Título (Obligatorio)
  let titulo = "";
  while (!titulo.trim()) {
    titulo = leerTexto("1. Ingresa el Título (Obligatorio): ");
    if (!titulo.trim()) {
      console.log("-> El título no puede estar vacío. Por favor ingresa un título válido.");
    }
  }

  // 2. Descripción (Opcional)
  const descripcion = leerTexto("2. Ingresa la descripción (Opcional): ");

  // 3. Estado (Validación estricta)
  let estado: EstadoTarea = "Pendiente";
  let estadoValido = false;
  const mapaEstado: Record<string, EstadoTarea> = { P: "Pendiente", E: "En curso", T: "Terminada", C: "Cancelada" };

  while (!estadoValido) {
    const estInput = leerTexto("3. Estado ([P]endiente / [E]n curso / [T]erminada / [C]ancelada) [Por defecto: P]: ").trim().toUpperCase();
    
    if (estInput === "") {
      estado = "Pendiente";
      estadoValido = true;
    } else if (mapaEstado[estInput]) {
      estado = mapaEstado[estInput];
      estadoValido = true;
    } else {
      console.log("-> Entrada no válida. Debes ingresar una letra ([P], [E], [T], [C]) o presionar Enter para el valor por defecto.");
    }
  }

  // 4. Dificultad (Validación estricta)
  let dificultad: DificultadTarea = "Fácil";
  let difValida = false;
  const mapaDificultad: Record<string, DificultadTarea> = { "1": "Fácil", "2": "Medio", "3": "Difícil" };

  while (!difValida) {
    const difInput = leerTexto("4. Dificultad ([1] Fácil / [2] Medio / [3] Difícil) [Por defecto: 1]: ").trim();

    if (difInput === "") {
      dificultad = "Fácil";
      difValida = true;
    } else if (mapaDificultad[difInput]) {
      dificultad = mapaDificultad[difInput];
      difValida = true;
    } else {
      console.log("-> Entrada no válida. Debes ingresar un número (1, 2 o 3) o presionar Enter para el valor por defecto.");
    }
  }

  // 5. Vencimiento (Opcional con validación de fecha)
  let vencimiento = "Sin Datos";
  let fechaValida = false;
  while (!fechaValida) {
    const vencInput = leerTexto("5. Vencimiento (DD/MM/YYYY) [Opcional]: ");
    if (!vencInput.trim()) {
      fechaValida = true;
    } else if (esFechaValida(vencInput)) {
      vencimiento = vencInput;
      fechaValida = true;
    } else {
      console.log("-> Fecha inválida. Ingresa un día y mes reales (ejemplo: 15/08/2025).");
    }
  }

  // Crear e insertar la tarea
  crearTarea(titulo, descripcion, estado, dificultad, vencimiento);

  console.log("\n¡Datos guardados!");
  pausar();
}

// Iniciar aplicación
iniciarApp();