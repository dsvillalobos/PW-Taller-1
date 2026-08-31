function calculadora(nombre, precio, porcentaje){
    precio_final = (precio * (100 - porcentaje)/100);
    alert(`El precio final de ${nombre} con el descuento es ${precio_final}`);
    
};

let nombre = prompt(`Escribe el nombre del producto`);
let precio = prompt(`Escribe el precio del producto`);
let porcentaje = prompt(`Escribe el porcentaje de descuento del producto`);

calculadora(nombre, precio, porcentaje);