const pantalla = document.getElementById("pantalla");
const operadores = ["+", "-", "*", "/"];

// true cuando en la pantalla hay un resultado y no una cuenta a medias
let hayResultado = false;


// Devuelve el número que se está escribiendo: lo que hay después del último operador
function numeroActual() {
    let partes = pantalla.value.split(/[+\-*\/]/);
    return partes[partes.length - 1];
}

// Añade a la pantalla el número, el punto o el operador pulsado
function agregar(valor) {
    let esOperador = operadores.includes(valor);

    // Tras un error se empieza de cero.
    // Tras un resultado, un número empieza otra cuenta y un operador sigue con el resultado
    if (pantalla.value === "Error" || (hayResultado && !esOperador)) {
        pantalla.value = "";
    }
    hayResultado = false;

    let ultimo = pantalla.value.slice(-1);

    if (esOperador) {
        // Al principio solo se permite el signo menos (número negativo)
        if (pantalla.value === "" || pantalla.value === "-") {
            if (valor === "-") {
                pantalla.value = "-";
            }
            return;
        }

        // No puede haber dos operadores seguidos: el nuevo sustituye al anterior
        if (operadores.includes(ultimo) || ultimo === ".") {
            pantalla.value = pantalla.value.slice(0, -1);
        }
    } else if (valor === ".") {
        // Solo un punto decimal por número
        if (numeroActual().includes(".")) {
            return;
        }
        if (numeroActual() === "") {
            valor = "0.";
        }
    } else {
        // Sin ceros a la izquierda: "07" se queda en "7"
        if (numeroActual() === "0") {
            pantalla.value = pantalla.value.slice(0, -1);
        }
    }

    pantalla.value += valor;
}

// Borra toda la pantalla
function borrar() {
    pantalla.value = "";
    hayResultado = false;
}

// Borra solo el último carácter
function borrarUltimo() {
    if (pantalla.value === "Error" || hayResultado) {
        borrar();
    } else {
        pantalla.value = pantalla.value.slice(0, -1);
    }
}

// Calcula la operación escrita en la pantalla
function calcular() {
    if (pantalla.value === "" || pantalla.value === "Error") {
        return;
    }

    try {
        // eval() es seguro aquí porque en la pantalla solo entran los valores de los botones
        let resultado = eval(pantalla.value);

        if (isFinite(resultado)) {
            // Redondea a 8 decimales como máximo
            pantalla.value = Math.round(resultado * 100000000) / 100000000;
        } else {
            // Dividir entre cero da Infinity o NaN
            pantalla.value = "Error";
        }
    } catch {
        pantalla.value = "Error";
    }

    hayResultado = true;
}


/* ---------- Eventos ---------- */

// Botones de números, punto y operadores
document.querySelectorAll("[data-valor]").forEach(function(boton) {
    boton.addEventListener("click", function() {
        agregar(boton.dataset.valor);
    });
});

document.getElementById("borrar").addEventListener("click", borrar);
document.getElementById("igual").addEventListener("click", calcular);

// Teclado del ordenador
document.addEventListener("keydown", function(evento) {
    let tecla = evento.key;

    if ("0123456789".includes(tecla) || operadores.includes(tecla) || tecla === ".") {
        agregar(tecla);
    } else if (tecla === ",") {
        agregar(".");
    } else if (tecla === "Enter" || tecla === "=") {
        evento.preventDefault();
        calcular();
    } else if (tecla === "Backspace") {
        borrarUltimo();
    } else if (tecla === "Escape") {
        borrar();
    }
});
