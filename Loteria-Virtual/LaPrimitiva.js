function generar() {

    let numeros = [];
    let reintegro = [];

    // 6 números del 1 al 49, sin repetir
    while (numeros.length < 6) {

        let numero = Math.floor(Math.random() * 49) + 1;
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

    // El reintegro es un solo número del 0 al 9
    reintegro.push(Math.floor(Math.random() * 10));

    // Ordena de menor a mayor
    numeros.sort(function (a, b) { return a - b; });

    pintar(numeros, reintegro, "Reintegro");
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
