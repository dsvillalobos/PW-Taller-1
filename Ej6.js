// Producto
class Producto {
  constructor(nombre, precio, stock) {
    this.nombre = nombre;
    this.precio = precio;
    this.stock = stock;
  }

  // Ingresar informacion
  ingresarInformacion() {
    do {
      this.nombre = window.prompt("Ingrese el nombre del producto:");

      if (this.nombre === "") {
        alert("El nombre no puede estar vacio.");
      }
    } while (this.nombre === "");

    do {
      this.precio = parseFloat(
        window.prompt("Ingrese el precio del producto:"),
      );

      if (this.precio <= 0 || this.precio === null) {
        alert("El precio debe ser mayor a 0.");
      }
    } while (this.precio <= 0 || this.precio === null);

    do {
      this.stock = parseInt(
        window.prompt("Ingrese la cantidad de stock del producto:"),
      );

      if (this.stock < 0) {
        alert("El stock no puede ser negativo.");
      }
    } while (this.stock < 0);
  }

  // Imprimir informacion
  imprimirInformacion() {
    window.alert(
      "Nombre: " +
        this.nombre +
        "\nPrecio: " +
        this.precio +
        "\nStock: " +
        this.stock,
    );
  }
}

// Loop para meter 2 productos
for (let i = 0; i < 2; i++) {
  window.alert("-- Producto " + (i + 1) + " --");
  let producto = new Producto();
  producto.ingresarInformacion();
  producto.imprimirInformacion();
}
