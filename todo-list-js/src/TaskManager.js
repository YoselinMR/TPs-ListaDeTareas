const Task = require('./Task');

class TaskManager {
  constructor() {
    // Inicialmente la lista comienza completamente vacía
    this.tareas = [];
  }

  obtenerTodas() {
    return this.tareas;
  }

  obtenerPorEstado(estado) {
    return this.tareas.filter(t => t.estado.toLowerCase() === estado.toLowerCase());
  }

  buscarPorTitulo(query) {
    return this.tareas.filter(t => t.titulo.toLowerCase().includes(query.toLowerCase()));
  }

  agregarTarea(tarea) {
    this.tareas.push(tarea);
  }
}

module.exports = TaskManager;