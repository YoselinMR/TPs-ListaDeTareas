// Función constructora para Task
function Task(titulo, descripcion, estado, dificultad, vencimiento) {
  this.titulo = titulo || "";
  this.descripcion = descripcion || "";
  this.estado = estado || "Pendiente";
  this.dificultad = dificultad || "Fácil";
  this.vencimiento = vencimiento || "Sin Datos";
  
  const ahora = new Date();
  this.creacion = ahora.toLocaleString("es-ES", { dateStyle: "short", timeStyle: "short" });
  this.ultimaEdicion = this.creacion;
}

// Método agregado al prototipo de Task
Task.prototype.mostrarDetalle = function () {
  console.log("====================================");
  console.log(`Título: ${this.titulo}`);
  console.log(`Descripción: ${this.descripcion || "Sin descripción"}`);
  console.log(`Estado: ${this.estado}`);
  console.log(`Dificultad: ${this.dificultad}`);
  console.log(`Vencimiento: ${this.vencimiento}`);
  console.log(`Creación: ${this.creacion}`);
  console.log(`Última edición: ${this.ultimaEdicion}`);
  console.log("====================================");
};

module.exports = Task;