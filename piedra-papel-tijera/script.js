const jugadas = ["Piedra", "Papel", "Tijera"];

let victoriasUsuario = 0;
let victoriasCPU = 0;
let empates = 0;

const resultado = document.getElementById("resultado");


// Una ronda: el usuario elige con el botón y la CPU elige al azar
function jugar(jugadaUsuario) {
    // Math.random() * 3 da un número entre 0 y 2,99; Math.floor lo deja en 0, 1 o 2
    let jugadaCPU = jugadas[Math.floor(Math.random() * 3)];

    document.getElementById("jugadaUsuario").textContent = jugadaUsuario;
    document.getElementById("jugadaCPU").textContent = jugadaCPU;

    comprobar(jugadaUsuario, jugadaCPU);
}

// Compara las dos jugadas, muestra quién gana y suma el punto
function comprobar(usuario, cpu) {
    if (usuario === cpu) {
        empates++;
        resultado.textContent = "¡Empate!";
    } else if (
        (usuario === "Piedra" && cpu === "Tijera") ||
        (usuario === "Papel" && cpu === "Piedra") ||
        (usuario === "Tijera" && cpu === "Papel")
    ) {
        victoriasUsuario++;
        resultado.textContent = "¡Ganas tú!";
    } else {
        victoriasCPU++;
        resultado.textContent = "¡Gana la CPU!";
    }

    actualizarMarcador();
}

// Escribe los tres contadores en la página
function actualizarMarcador() {
    document.getElementById("victoriasUsuario").textContent = victoriasUsuario;
    document.getElementById("victoriasCPU").textContent = victoriasCPU;
    document.getElementById("empates").textContent = empates;
}

// Pone el marcador a cero y borra la última ronda
function reiniciar() {
    victoriasUsuario = 0;
    victoriasCPU = 0;
    empates = 0;
    actualizarMarcador();

    document.getElementById("jugadaUsuario").textContent = "—";
    document.getElementById("jugadaCPU").textContent = "—";
    resultado.textContent = "Elige una jugada para empezar.";
}


/* ---------- Eventos ---------- */

document.querySelectorAll(".jugada").forEach(function(boton) {
    boton.addEventListener("click", function() {
        jugar(boton.dataset.jugada);
    });
});

document.getElementById("reiniciar").addEventListener("click", reiniciar);
