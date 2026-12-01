const casillas = document.querySelectorAll(".casillas");
const mensaje = document.getElementById("mensaje");

let temporizadorCPU;
let tablero = ["", "", "", "", "", "", "", "", ""];
let victoriasUsuario = 0;
let victoriasCPU = 0;
let terminado = false;
let turnoCPU = false;

// Las 8 formas de ganar: 3 filas, 3 columnas y 2 diagonales
const combinaciones = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
];

// Clic del usuario en una casilla
casillas.forEach((casilla, i) => {
    casilla.addEventListener("click", () => {
        // No se puede jugar en una casilla ocupada, con la partida terminada o en el turno de la CPU
        if (tablero[i] !== "" || terminado || turnoCPU) {
            return;
        }

        colocar(i, "X");
        if (comprobar("X")) return;

        turnoCPU = true;
        mensaje.textContent = "Turno de la CPU...";
        temporizadorCPU = setTimeout(jugarCPU, 500);
    });
});

document.getElementById("reiniciar").addEventListener("click", reiniciar);

// Guarda la jugada en el tablero y la pinta (los colores están en el CSS)
function colocar(i, jugador) {
    tablero[i] = jugador;
    casillas[i].textContent = jugador;

    if (jugador === "X") {
        casillas[i].classList.add("x");
    } else {
        casillas[i].classList.add("o");
    }
}

// Mira si el jugador ha ganado o si hay empate. Devuelve true si la partida ha terminado
function comprobar(jugador) {
    const gana = combinaciones.some(combinacion =>
        combinacion.every(i => tablero[i] === jugador)
    );

    if (gana) {
        terminado = true;

        if (jugador === "X") {
            victoriasUsuario++;
            document.getElementById("victoriasUsuario").textContent = victoriasUsuario;
            mensaje.textContent = "¡Has ganado!";
        } else {
            victoriasCPU++;
            document.getElementById("victoriasCPU").textContent = victoriasCPU;
            mensaje.textContent = "¡Ha ganado la CPU!";
        }
        return true;
    }

    if (tablero.every(casilla => casilla !== "")) {
        terminado = true;
        mensaje.textContent = "¡Empate!";
        return true;
    }

    return false;
}

// Busca una línea donde el jugador tenga 2 casillas y la tercera esté libre.
// Devuelve la posición libre, o -1 si no hay ninguna
function buscarJugada(jugador) {
    for (let combinacion of combinaciones) {
        const libres = combinacion.filter(i => tablero[i] === "");
        const ocupadas = combinacion.filter(i => tablero[i] === jugador);

        if (ocupadas.length === 2 && libres.length === 1) {
            return libres[0];
        }
    }
    return -1;
}

// Turno de la CPU: 1) intenta ganar, 2) bloquea al usuario, 3) juega al azar
function jugarCPU() {
    if (terminado) return;

    let posicion = buscarJugada("O");

    if (posicion === -1) {
        posicion = buscarJugada("X");
    }

    if (posicion === -1) {
        const libres = tablero
            .map((valor, i) => valor === "" ? i : -1)
            .filter(i => i !== -1);
        posicion = libres[Math.floor(Math.random() * libres.length)];
    }

    if (posicion !== undefined) {
        colocar(posicion, "O");
        comprobar("O");
    }

    turnoCPU = false;
    if (!terminado) {
        mensaje.textContent = "Tu turno: X";
    }
}

// Vacía el tablero para otra partida (el marcador se mantiene)
function reiniciar() {
    clearTimeout(temporizadorCPU);
    tablero = ["", "", "", "", "", "", "", "", ""];
    terminado = false;
    turnoCPU = false;

    casillas.forEach(casilla => {
        casilla.textContent = "";
        casilla.classList.remove("x", "o");
    });

    mensaje.textContent = "Tu turno: X";
}
