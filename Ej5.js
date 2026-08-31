// Variables
let nombre = "";

// Definicion de funciones
function ingresarNombre() {
  do {
    nombre = window.prompt("Ingrese su nombre:");

    if (nombre === "") {
      alert("El nombre no puede estar vacio.");
    }
  } while (nombre === "");
}

function convertirMinusculas(nombre) {
  return nombre.toLowerCase();
}

function eliminarEspacios(nombre) {
  return nombre.replace(/\s+/g, "");
}

function agregarDev(nombre) {
  return nombre + "_dev";
}

// Llamado de funciones
ingresarNombre();
nombre = convertirMinusculas(nombre);
nombre = eliminarEspacios(nombre);
nombre = agregarDev(nombre);

// Mostrar resultado
window.alert(nombre);
