//Calculadora
let num1 = parseFloat(prompt("Ingrese el numero 1: "));
let num2 = parseFloat(prompt("Ingrese el numero 2: "));
let op = prompt("Ingrese la operación (1-suma, 2-resta 3-multiplicacion, 4-division, 5-salir");
function Calc(num1, num2, op) {
    do {

        switch (Number(op)) {
            case 1:
                {
                    alert("La suma de los dos números es: " + Number(num1) + Number(num2));
                    break;
                }
            case 2:
                {
                    alert("La resta de los dos numeros es: " + Number(num1) - Number(num2));
                    break;
                }
            case 3: {
                alert("La multiplicacion de los dos numeros es: " + Number(num1) * Number(num2));
                break;
            }
            case 4: {
                if (num2 === 0) {
                    alert("No se puede dividir entre 0")
                    break;
                }
                else {
                    alert("La division de los dos numeros es: " + Number(num1) / Number(num2));
                    break;
                }
            }
            case 5: {
                alert("Saliendo...");
                break;
            }
            default: {
                alert("Ingresa una operacion valida");
                break;
            }
        }
    } while (op != 5);
}

Calc(num1, num2, op);