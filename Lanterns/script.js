
document.querySelectorAll("details").forEach(function (sinopsis) {
  sinopsis.addEventListener("toggle", function () {
    const boton = sinopsis.querySelector("summary");

    if (sinopsis.open) {
      boton.textContent = "Ocultar sinopsis";
    } else {
      boton.textContent = "Mostrar sinopsis";
    }
  });
});