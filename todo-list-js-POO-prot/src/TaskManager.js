const Task = require('./Task');

// Función constructora para TaskManager
function TaskManager() {
  this.tareas = [];
}

// Métodos en el prototipo
TaskManager.prototype.agregarTarea = function (tarea) {
  this.tareas.push(tarea);
};

TaskManager.prototype.obtenerTodas = function () {
  return this.tareas;
};

TaskManager.prototype.obtenerPorEstado = function (estado) {
  return this.tareas.filter(function (t) {
    return t.estado.toLowerCase() === estado.toLowerCase();
  });
};

TaskManager.prototype.buscarPorTitulo = function (criterio) {
  const termino = criterio.toLowerCase().trim();
  return this.tareas.filter(function (t) {
    return t.titulo.toLowerCase().includes(termino);
  });
};

module.exports = TaskManager;