import { Tarea, ListaTareas, EstadoTarea, DificultadTarea } from './src/types';
import {
  crearTarea,
  agregarTarea,
  obtenerPorEstado,
  buscarPorTitulo,
  actualizarTarea,
  reemplazarTareaEnLista
} from './src/taskOperations';
import {
  pausar,
  leerTexto,
  solicitarLecturaValida,
  mostrarDetalleTarea,
  imprimirLista
} from './src/cli';
import { esFechaValida, obtenerFechaActualFormateada } from './src/utils';

const mapaEstado: Record<string, EstadoTarea> = Object.freeze({
  P: "Pendiente",
  E: "En curso",
  T: "Terminada",
  C: "Cancelada"
});

const mapaDificultad: Record<string, DificultadTarea> = Object.freeze({
  "1": "Fácil",
  "2": "Medio",
  "3": "Difícil"
});

// Menú Principal Recursivo
const menuPrincipal = (lista: ListaTareas, usuario: string): ListaTareas => {
  console.clear();
  console.log(`¡Hola ${usuario}!\n`);
  console.log("¿Qué deseas hacer?");
  console.log("[1] Ver Mis Tareas.");
  console.log("[2] Buscar una Tarea.");
  console.log("[3] Agregar una Tarea.");
  console.log("[0] Salir.\n");

  const opcion = leerTexto("> ").trim();

  switch (opcion) {
    case "1": {
      const nuevaLista = menuVerMisTareas(lista);
      return menuPrincipal(nuevaLista, usuario);
    }
    case "2": {
      const nuevaLista = menuBuscarTarea(lista);
      return menuPrincipal(nuevaLista, usuario);
    }
    case "3": {
      const nuevaLista = menuAgregarTarea(lista);
      return menuPrincipal(nuevaLista, usuario);
    }
    case "0":
      console.log(`\n¡Hasta luego, ${usuario}!`);
      return lista;
    default:
      console.log("\nOpción inválida. Intenta de nuevo.");
      pausar();
      return menuPrincipal(lista, usuario);
  }
};

// Submenú Ver Tareas
const menuVerMisTareas = (lista: ListaTareas): ListaTareas => {
  console.clear();
  console.log("¿Qué tareas deseas ver?\n");
  console.log("[1] Todas");
  console.log("[2] Pendientes");
  console.log("[3] En curso");
  console.log("[4] Terminadas");
  console.log("[0] Volver\n");

  const opcion = leerTexto("> ").trim();

  switch (opcion) {
    case "1":
      return listarTareas(lista, lista, "Estas son tus tareas:");
    case "2":
      return listarTareas(lista, obtenerPorEstado(lista, "Pendiente"), "Estas son tus tareas pendientes:");
    case "3":
      return listarTareas(lista, obtenerPorEstado(lista, "En curso"), "Estas son tus tareas en curso:");
    case "4":
      return listarTareas(lista, obtenerPorEstado(lista, "Terminada"), "Estas son tus tareas terminadas:");
    case "0":
      return lista;
    default:
      console.log("\nOpción inválida.");
      pausar();
      return lista;
  }
};

// Listar Tareas con Selección Validada Recursivamente
const listarTareas = (
  listaCompleta: ListaTareas,
  subLista: ListaTareas,
  encabezado: string
): ListaTareas => {
  console.clear();
  console.log(`${encabezado}\n`);

  if (subLista.length === 0) {
    console.log("No hay tareas registradas en esta sección.");
    pausar();
    return listaCompleta;
  }

  imprimirLista(subLista);

  console.log("\n¿Deseas ver los detalles de alguna?");
  
  const num = solicitarLecturaValida<number>(
    "Introduce el número para verla o 0 para volver: ",
    (input) => {
      const val = parseInt(input.trim(), 10);
      return input.trim() === "0" || (!isNaN(val) && val > 0 && val <= subLista.length);
    },
    (input) => parseInt(input.trim(), 10),
    `Selección inválida. Ingrese un número entre 1 y ${subLista.length}, o 0 para volver.`
  );

  if (num === 0) return listaCompleta;
  return menuDetallesTarea(listaCompleta, subLista[num - 1]);
};

// Menú Detalles
const menuDetallesTarea = (listaCompleta: ListaTareas, tarea: Tarea): ListaTareas => {
  console.clear();
  mostrarDetalleTarea(tarea);

  const opcion = solicitarLecturaValida<string>(
    "Si deseas editarla, presiona E, o presiona 0 para volver: ",
    (input) => {
      const val = input.trim().toUpperCase();
      return val === "E" || val === "0";
    },
    (input) => input.trim().toUpperCase(),
    "Opción inválida. Ingrese 'E' para editar o '0' para volver."
  );

  if (opcion === "E") {
    return menuEditarTarea(listaCompleta, tarea);
  }
  return listaCompleta;
};

// Menú Editar Tarea
const menuEditarTarea = (listaCompleta: ListaTareas, tarea: Tarea): ListaTareas => {
  console.clear();
  console.log(`Estás editando la tarea: "${tarea.titulo}".\n`);
  console.log("- Si deseas mantener los valores de un atributo, simplemente déjalo en blanco.");
  console.log("- Si deseas dejar en blanco un atributo opcional, escribe un espacio.\n");

  // 1. Descripción
  const descInput = leerTexto("1. Ingresa la descripción: ");
  const nuevaDesc = descInput === " " ? "" : descInput.trim() !== "" ? descInput : tarea.descripcion;

  // 2. Estado
  const nuevoEstado = solicitarLecturaValida<EstadoTarea>(
    "2. Estado ([P]endiente / [E]n curso / [T]erminada / [C]ancelada): ",
    (input) => {
      const val = input.trim().toUpperCase();
      return val === "" || mapaEstado[val] !== undefined;
    },
    (input) => {
      const val = input.trim().toUpperCase();
      return val === "" ? tarea.estado : mapaEstado[val];
    },
    "Entrada no válida. Debes ingresar una letra ([P], [E], [T], [C]) o dejarlo en blanco."
  );

  // 3. Dificultad
  const nuevaDificultad = solicitarLecturaValida<DificultadTarea>(
    "3. Dificultad ([1] Fácil / [2] Medio / [3] Difícil): ",
    (input) => {
      const val = input.trim();
      return val === "" || mapaDificultad[val] !== undefined;
    },
    (input) => {
      const val = input.trim();
      return val === "" ? tarea.dificultad : mapaDificultad[val];
    },
    "Entrada no válida. Debes ingresar un número (1, 2 o 3) o dejarlo en blanco."
  );

  // 4. Vencimiento
  const nuevoVencimiento = solicitarLecturaValida<string>(
    "4. Vencimiento (DD/MM/YYYY): ",
    (input) => input === " " || input.trim() === "" || esFechaValida(input),
    (input) => (input === " " ? "Sin Datos" : input.trim() === "" ? tarea.vencimiento : input),
    "Fecha inválida. Ingresa una fecha válida (ejemplo: 25/12/2025) o déjalo en blanco."
  );

  const tareaActualizada = actualizarTarea(
    tarea,
    {
      descripcion: nuevaDesc,
      estado: nuevoEstado,
      dificultad: nuevaDificultad,
      vencimiento: nuevoVencimiento
    },
    obtenerFechaActualFormateada()
  );

  console.log("\n¡Datos guardados!");
  pausar();

  return reemplazarTareaEnLista(listaCompleta, tarea, tareaActualizada);
};

// Buscar Tarea
const menuBuscarTarea = (lista: ListaTareas): ListaTareas => {
  console.clear();
  console.log("Introduce el título de una Tarea para buscarla:");
  const clave = leerTexto("> ");

  const resultados = buscarPorTitulo(lista, clave);

  if (resultados.length > 0) {
    return listarTareas(lista, resultados, "Estas son las tareas relacionadas:");
  } else {
    console.log("\nNo hay tareas relacionadas con la búsqueda.");
    pausar();
    return lista;
  }
};

// Agregar Tarea
const menuAgregarTarea = (lista: ListaTareas): ListaTareas => {
  console.clear();
  console.log("Estás creando una nueva tarea.\n");

  const titulo = solicitarLecturaValida<string>(
    "1. Ingresa el Título (Obligatorio): ",
    (input) => input.trim().length > 0 && input.trim().length <= 100,
    (input) => input.trim(),
    "El título no puede estar vacío ni superar los 100 caracteres."
  );

  const descripcion = leerTexto("2. Ingresa la descripción (Opcional): ");

  const estado = solicitarLecturaValida<EstadoTarea>(
    "3. Estado ([P]endiente / [E]n curso / [T]erminada / [C]ancelada) [Por defecto: P]: ",
    (input) => {
      const val = input.trim().toUpperCase();
      return val === "" || mapaEstado[val] !== undefined;
    },
    (input) => {
      const val = input.trim().toUpperCase();
      return val === "" ? "Pendiente" : mapaEstado[val];
    },
    "Entrada no válida. Debes ingresar una letra ([P], [E], [T], [C]) o presionar Enter."
  );

  const dificultad = solicitarLecturaValida<DificultadTarea>(
    "4. Dificultad ([1] Fácil / [2] Medio / [3] Difícil) [Por defecto: 1]: ",
    (input) => {
      const val = input.trim();
      return val === "" || mapaDificultad[val] !== undefined;
    },
    (input) => {
      const val = input.trim();
      return val === "" ? "Fácil" : mapaDificultad[val];
    },
    "Entrada no válida. Debes ingresar un número (1, 2 o 3) o presionar Enter."
  );

  const vencimiento = solicitarLecturaValida<string>(
    "5. Vencimiento (DD/MM/YYYY) [Opcional]: ",
    (input) => !input.trim() || esFechaValida(input),
    (input) => (!input.trim() ? "Sin Datos" : input),
    "Fecha inválida. Ingresa un día y mes reales (ejemplo: 15/08/2025)."
  );

  const nuevaTarea = crearTarea(
    titulo,
    descripcion,
    estado,
    dificultad,
    vencimiento,
    obtenerFechaActualFormateada()
  );

  console.log("\n¡Datos guardados!");
  pausar();

  return agregarTarea(lista, nuevaTarea);
};

// Punto de entrada de la aplicación
const iniciarApp = (): void => {
  console.clear();
  console.log("====================================");
  const entradaNombre = leerTexto("Por favor, ingresa tu nombre: ").trim();
  const usuario = entradaNombre || "Usuario";
  
  const listaInicial: ListaTareas = Object.freeze([]);
  menuPrincipal(listaInicial, usuario);
};

iniciarApp();