function generar() {

    let numeros = [];
    let estrellas = [];

    // 5 números del 1 al 50, sin repetir
    while (numeros.length < 5) {

        let numero = Math.floor(Math.random() * 50) + 1;
        let repetido = false;

        for (let i = 0; i < numeros.length; i++) {

            if (numero === numeros[i]) {
                repetido = true;
            }
        }

        if (repetido === false) {
            numeros.push(numero);
        }
    }

    // 2 estrellas del 1 al 12, sin repetir
    while (estrellas.length < 2) {

        let estrella = Math.floor(Math.random() * 12) + 1;
        let repetido = false;

        for (let i = 0; i < estrellas.length; i++) {

            if (estrella === estrellas[i]) {
                repetido = true;
            }
        }

        if (repetido === false) {
            estrellas.push(estrella);
        }
    }

    // Ordena de menor a mayor
    numeros.sort(function (a, b) { return a - b; });
    // Ordena de menor a mayor
    estrellas.sort(function (a, b) { return a - b; });

    pintar(numeros, estrellas, "Estrellas");
}

// Pinta los números como bolas en la página
function pintar(numeros, extras, nombreExtra) {

    let html = "";

    for (let i = 0; i < numeros.length; i++) {
        html += '<span class="bola">' + numeros[i] + '</span>';
    }

    html += '<span class="etiqueta">' + nombreExtra + '</span>';

    for (let i = 0; i < extras.length; i++) {
        html += '<span class="bola extra">' + extras[i] + '</span>';
    }

    document.getElementById('resultado').innerHTML = html;
}
