// Lista con los nombres de los personajes guardados
let coleccion = [];


/* ---------- Colección ---------- */

// Añade a la colección el personaje de la tarjeta, o lo quita si ya estaba
function guardar(boton) {
    let tarjeta = boton.closest(".tarjeta");
    let nombre = tarjeta.querySelector("h3").textContent;

    if (coleccion.includes(nombre)) {
        coleccion = coleccion.filter(
            personaje => personaje !== nombre
        );
        boton.textContent = "♡ Guardar";
    } else {
        coleccion.push(nombre);
        boton.textContent = "♥ Guardado";
    }

    actualizarColeccion();
}

// Actualiza los dos contadores y la lista de "Mi colección"
function actualizarColeccion() {
    document.getElementById("cantidad").textContent = coleccion.length;
    document.getElementById("totalColeccion").textContent = coleccion.length;

    let lista = document.getElementById("listaColeccion");

    if (coleccion.length === 0) {
        lista.textContent = "Todavía no has añadido personajes.";
    } else {
        lista.textContent = coleccion.join(" | ");
    }
}


/* ---------- Ficha ---------- */

// Muestra u oculta el texto de la ficha dentro de la tarjeta
function verFicha(boton) {
    let ficha = boton.closest(".tarjeta").querySelector(".ficha");

    if (ficha.hidden) {
        ficha.hidden = false;
        boton.textContent = "OCULTAR FICHA";
    } else {
        ficha.hidden = true;
        boton.textContent = "VER FICHA";
    }
}


/* ---------- Filtros ---------- */

// Muestra solo las tarjetas que coinciden con el nombre y la categoría
function filtrar() {
    let texto = document.getElementById("busqueda")
        .value.trim().toLowerCase();
    let categoria = document.getElementById("categoria")
        .value;
    let tarjetas = document.querySelectorAll(".tarjeta");
    let visibles = 0;

    tarjetas.forEach(function(tarjeta) {
        let nombre = tarjeta.querySelector("h3")
            .textContent.toLowerCase();
        let tipo = tarjeta.dataset.categoria;

        let coincideNombre = nombre.includes(texto);
        let coincideCategoria = categoria === "todos" || tipo === categoria;

        if (coincideNombre && coincideCategoria) {
            tarjeta.style.display = "";
            visibles++;
        } else {
            tarjeta.style.display = "none";
        }
    });

    // Oculta las categorías que se han quedado sin ninguna tarjeta
    document.querySelectorAll(".categoria").forEach(function(grupo) {
        let quedan = 0;

        grupo.querySelectorAll(".tarjeta").forEach(function(tarjeta) {
            if (tarjeta.style.display !== "none") {
                quedan++;
            }
        });

        if (quedan === 0) {
            grupo.style.display = "none";
        } else {
            grupo.style.display = "";
        }
    });

    // Aviso cuando no hay ningún resultado
    if (visibles === 0) {
        document.getElementById("sinResultados").hidden = false;
    } else {
        document.getElementById("sinResultados").hidden = true;
    }
}

// Vacía el buscador y vuelve a mostrar todo
function limpiar() {
    document.getElementById("busqueda").value = "";
    document.getElementById("categoria").value = "todos";
    filtrar();
}


/* ---------- Eventos ---------- */

document.querySelectorAll(".guardar").forEach(function(boton) {
    boton.addEventListener("click", function() {
        guardar(boton);
    });
});

document.querySelectorAll(".ver-ficha").forEach(function(boton) {
    boton.addEventListener("click", function() {
        verFicha(boton);
    });
});

// Filtra mientras se escribe y al cambiar de categoría
document.getElementById("busqueda").addEventListener("input", filtrar);
document.getElementById("categoria").addEventListener("change", filtrar);
document.getElementById("aplicar").addEventListener("click", filtrar);
document.getElementById("restablecer").addEventListener("click", limpiar);
