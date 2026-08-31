function calificador(nota){
    
    let resultado = ""

    switch(true){
        case nota >= 90:
            resultado = "Excelente";
            break;
        case nota >= 80:
            resultado = "Muy bueno";
            break;
        case nota >= 70:
            resultado = "Bueno";
            break;
        case nota >= 60:
            resultado = "Regular";
            break;
        case nota < 60:
            resultado = "Reprobado";
            break;
    }

    console.log(`${resultado}`);

}

calificador(100)