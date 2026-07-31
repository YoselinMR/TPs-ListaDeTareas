const readline = require('readline-sync');
const Task = require('./src/Task');
const TaskManager = require('./src/TaskManager');

// Configuración para asegurar UTF-8 en la consola
readline.setDefaultOptions({ encoding: 'utf8' });

const manager = new TaskManager();

function pausar() {
  readline.question("\nPresiona cualquier tecla para continuar...");
}

// Función auxiliar para validar fechas reales en formato DD/MM/YYYY
function esFechaValida(fechaStr) {
  if (!fechaStr || fechaStr.trim() === "") return true; // Si es opcional/vacía pasa

  const partes = fechaStr.split('/');
  if (partes.length !== 3) return false;

  const dia = parseInt(partes[0], 10);
  const mes = parseInt(partes[1], 10);
  const anio = parseInt(partes[2], 10);

  if (isNaN(dia) || isNaN(mes) || isNaN(anio)) return false;
  if (mes < 1 || mes > 12) return false;
  if (dia < 1 || dia > 31) return false;

  // Comprobar días reales del mes especificado
  const fechaObjeto = new Date(anio, mes - 1, dia);
  return (
    fechaObjeto.getFullYear() === anio &&
    fechaObjeto.getMonth() === mes - 1 &&
    fechaObjeto.getDate() === dia
  );
}

// Menú Principal
function menuPrincipal() {
  console.clear();
  console.log("====================================");
  const usuario = readline.question("Por favor, ingresa tu nombre: ").trim() || "Usuario";
  
  let salir = false;

  while (!salir) {
    console.clear();
    console.log(`¡Hola ${usuario}!\n`);
    console.log("¿Qué deseas hacer?");
    console.log("[1] Ver Mis Tareas.");
    console.log("[2] Buscar una Tarea.");
    console.log("[3] Agregar una Tarea.");
    console.log("[0] Salir.\n");

    const opcion = readline.question("> ").trim();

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
        console.log(`\n¡Hasta luego, ${usuario}!`);
        break;
      default:
        console.log("\nOpción inválida. Intenta de nuevo.");
        pausar();
    }
  }
}

// Menú Ver Mis Tareas
function menuVerMisTareas() {
  console.clear();
  console.log("¿Qué tareas deseas ver?\n");
  console.log("[1] Todas");
  console.log("[2] Pendientes");
  console.log("[3] En curso");
  console.log("[4] Terminadas");
  console.log("[0] Volver\n");

  const opcion = readline.question("> ").trim();
  let lista = [];

  switch (opcion) {
    case "1":
      lista = manager.obtenerTodas();
      break;
    case "2":
      lista = manager.obtenerPorEstado("Pendiente");
      break;
    case "3":
      lista = manager.obtenerPorEstado("En curso");
      break;
    case "4":
      lista = manager.obtenerPorEstado("Terminada");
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

// Listar Tareas con validación estricta de selección
function listarTareas(lista, tituloEncabezado) {
  console.clear();
  console.log(`${tituloEncabezado}\n`);

  if (lista.length === 0) {
    console.log("No hay tareas registradas en esta sección.");
    pausar();
    return;
  }

  lista.forEach((tarea, index) => {
    console.log(`[${index + 1}] ${tarea.titulo}`);
  });

  console.log("\n¿Deseas ver los detalles de alguna?");
  
  let seleccionValida = false;
  while (!seleccionValida) {
    const seleccion = readline.question("Introduce el número para verla o 0 para volver: ").trim();
    const num = parseInt(seleccion, 10);

    if (seleccion === "0") {
      seleccionValida = true;
      return;
    } else if (!isNaN(num) && num > 0 && num <= lista.length) {
      seleccionValida = true;
      menuDetallesTarea(lista[num - 1]);
    } else {
      console.log(`-> Selección inválida. Ingrese un número entre 1 y ${lista.length}, o 0 para volver.`);
    }
  }
}

// Menú Detalles de Tarea con validación de opción
function menuDetallesTarea(tarea) {
  console.clear();
  tarea.mostrarDetalle();

  let opcionValida = false;
  while (!opcionValida) {
    const opcion = readline.question("Si deseas editarla, presiona E, o presiona 0 para volver: ").trim().toUpperCase();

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

// Menú Edición de una Tarea con validaciones estrictas
function menuEditarTarea(tarea) {
  console.clear();
  console.log(`Estás editando la tarea: "${tarea.titulo}".\n`);
  console.log("- Si deseas mantener los valores de un atributo, simplemente déjalo en blanco.");
  console.log("- Si deseas dejar en blanco un atributo opcional, escribe un espacio.\n");

  // 1. Descripción
  const desc = readline.question("1. Ingresa la descripción: ");
  if (desc === " ") tarea.descripcion = "";
  else if (desc.trim() !== "") tarea.descripcion = desc;

  // 2. Estado (Validación estricta con letras válidas)
  let estadoValido = false;
  const mapaEstado = { P: "Pendiente", E: "En curso", T: "Terminada", C: "Cancelada" };
  while (!estadoValido) {
    const estInput = readline.question("2. Estado ([P]endiente / [E]n curso / [T]erminada / [C]ancelada): ").trim().toUpperCase();
    
    if (estInput === "") {
      estadoValido = true; // Mantiene el valor anterior
    } else if (mapaEstado[estInput]) {
      tarea.estado = mapaEstado[estInput];
      estadoValido = true;
    } else {
      console.log("-> Entrada no válida. Debes ingresar una letra ([P], [E], [T], [C]) o dejarlo en blanco.");
    }
  }

  // 3. Dificultad (Validación estricta solo con números permitidos)
  let difValida = false;
  const mapaDificultad = { "1": "Fácil", "2": "Medio", "3": "Difícil" };
  while (!difValida) {
    const difInput = readline.question("3. Dificultad ([1] Fácil / [2] Medio / [3] Difícil): ").trim();
    
    if (difInput === "") {
      difValida = true; // Mantiene el valor anterior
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
    const venc = readline.question("4. Vencimiento (DD/MM/YYYY): ");
    if (venc === " ") {
      tarea.vencimiento = "Sin Datos";
      fechaValida = true;
    } else if (venc.trim() === "") {
      fechaValida = true; // Mantiene el valor anterior
    } else if (esFechaValida(venc)) {
      tarea.vencimiento = venc;
      fechaValida = true;
    } else {
      console.log("-> Fecha inválida. Ingresa una fecha válida (ejemplo: 25/12/2025) o déjalo en blanco.");
    }
  }

  // Actualizar la fecha de última edición de forma automática
  const ahora = new Date();
  tarea.ultimaEdicion = ahora.toLocaleString("es-ES", {
    dateStyle: "short",
    timeStyle: "short"
  });

  console.log("\n¡Datos guardados!");
  pausar();
}

// Menú Buscar una Tarea
function menuBuscarTarea() {
  console.clear();
  console.log("Introduce el título de una Tarea para buscarla:");
  const clave = readline.question("> ");

  const resultados = manager.buscarPorTitulo(clave);

  if (resultados.length > 0) {
    listarTareas(resultados, "Estas son las tareas relacionadas:");
  } else {
    console.log("\nNo hay tareas relacionadas con la búsqueda.");
    pausar();
  }
}

// Menú Agregar una Tarea con validaciones estrictas
function menuAgregarTarea() {
  console.clear();
  console.log("Estás creando una nueva tarea.\n");

  // 1. Título (Obligatorio)
  let titulo = "";
  while (!titulo.trim()) {
    titulo = readline.question("1. Ingresa el Título (Obligatorio): ");
    if (!titulo.trim()) {
      console.log("-> El título no puede estar vacío. Por favor ingresa un título válido.");
    }
  }

  // 2. Descripción (Opcional)
  const descripcion = readline.question("2. Ingresa la descripción (Opcional): ");

  // 3. Estado (Validación estricta)
  let estado = "Pendiente";
  let estadoValido = false;
  const mapaEstado = { P: "Pendiente", E: "En curso", T: "Terminada", C: "Cancelada" };

  while (!estadoValido) {
    const estInput = readline.question("3. Estado ([P]endiente / [E]n curso / [T]erminada / [C]ancelada) [Por defecto: P]: ").trim().toUpperCase();
    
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

  // 4. Dificultad (Validación estricta solo con números permitidos)
  let dificultad = "Fácil";
  let difValida = false;
  const mapaDificultad = { "1": "Fácil", "2": "Medio", "3": "Difícil" };

  while (!difValida) {
    const difInput = readline.question("4. Dificultad ([1] Fácil / [2] Medio / [3] Difícil) [Por defecto: 1]: ").trim();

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

  // 5. Vencimiento (Opcional con control de fecha)
  let vencimiento = "Sin Datos";
  let fechaValida = false;
  while (!fechaValida) {
    const vencInput = readline.question("5. Vencimiento (DD/MM/YYYY) [Opcional]: ");
    if (!vencInput.trim()) {
      fechaValida = true;
    } else if (esFechaValida(vencInput)) {
      vencimiento = vencInput;
      fechaValida = true;
    } else {
      console.log("-> Fecha inválida. Ingresa un día y mes reales (ejemplo: 15/08/2025).");
    }
  }

  // Creación y registro de la nueva tarea
  const nuevaTarea = new Task(titulo, descripcion, estado, dificultad, vencimiento);
  manager.agregarTarea(nuevaTarea);

  console.log("\n¡Datos guardados!");
  pausar();
}

// Inicio del programa
menuPrincipal();