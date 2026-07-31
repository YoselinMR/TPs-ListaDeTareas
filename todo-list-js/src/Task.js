class Task {
  constructor(titulo, descripcion = "", estado = "Pendiente", dificultad = "Fácil", vencimiento = "Sin Datos") {
    this.titulo = titulo;
    this.descripcion = descripcion;
    this.estado = estado || "Pendiente";
    this.dificultad = dificultad || "Fácil";
    this.vencimiento = vencimiento || "Sin Datos";
    
    // Fecha y hora automáticas para la creación
    const ahora = new Date();
    this.creacion = ahora.toLocaleString("es-ES", {
      dateStyle: "short",
      timeStyle: "short"
    });
    
    // Inicialmente es igual a la fecha de creación
    this.ultimaEdicion = this.creacion;
  }

  // Muestra dificultad con estrellitas
  getDificultadEmoji() {
    switch (this.dificultad) {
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

  // Muestra el detalle formateado
  mostrarDetalle() {
    console.log(`\nEsta es la tarea que elegiste.\n`);
    console.log(`${this.titulo}`);
    console.log(`${this.descripcion || "Sin Descripción"}\n`);
    console.log(`Estado:       ${this.estado}`);
    console.log(`Dificultad:   ${this.getDificultadEmoji()}`);
    console.log(`Vencimiento:  ${this.vencimiento}`);
    console.log(`Creación:     ${this.creacion}`);
    console.log(`Últ. Edición: ${this.ultimaEdicion}\n`);
  }
}

module.exports = Task;