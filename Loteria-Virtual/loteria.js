// ==========================================================
// LOTERIA VIRTUAL - script unico para los tres sorteos
// El sorteo se elige segun la clase del <body>:
//   euromillones, bonoloto o primitiva
// ==========================================================

// Reglas de cada sorteo
const SORTEOS = {
    euromillones: {
        cantidad: 5, maximo: 50,            // 5 números del 1 al 50
        extras: 2, minimoExtra: 1, maximoExtra: 12,   // 2 estrellas del 1 al 12
        nombreExtra: "Estrellas"
    },
    bonoloto: {
        cantidad: 6, maximo: 49,            // 6 números del 1 al 49
        extras: 1, minimoExtra: 0, maximoExtra: 9,    // reintegro del 0 al 9
        nombreExtra: "Reintegro"
    },
    primitiva: {
        cantidad: 6, maximo: 49,            // 6 números del 1 al 49
        extras: 1, minimoExtra: 0, maximoExtra: 9,    // reintegro del 0 al 9
        nombreExtra: "Reintegro"
    }
};

// Devuelve las reglas del sorteo de la página actual
function sorteoActual() {
    for (let nombre in SORTEOS) {
        if (document.body.classList.contains(nombre)) {
            return SORTEOS[nombre];
        }
    }
    return null;
}

// Saca "cantidad" números entre "minimo" y "maximo", sin repetir y ordenados
function sacarNumeros(cantidad, minimo, maximo) {
    let numeros = [];

    while (numeros.length < cantidad) {
        let numero = Math.floor(Math.random() * (maximo - minimo + 1)) + minimo;

        if (numeros.includes(numero) === false) {
            numeros.push(numero);
        }
    }

    // Ordena de menor a mayor
    numeros.sort(function (a, b) { return a - b; });
    return numeros;
}

// Se ejecuta al pulsar el botón "Generar Combinación"
function generar() {
    let sorteo = sorteoActual();

    if (sorteo === null) {
        return;
    }

    let numeros = sacarNumeros(sorteo.cantidad, 1, sorteo.maximo);
    let extras = sacarNumeros(sorteo.extras, sorteo.minimoExtra, sorteo.maximoExtra);

    pintar(numeros, extras, sorteo.nombreExtra);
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
