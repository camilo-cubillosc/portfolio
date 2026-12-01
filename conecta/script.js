/* ---------- 1. Filtros por ciudad e interés ---------- */

const cartas = document.querySelectorAll('.perfil-carta');
const selCiudad = document.getElementById('filtro-ciudad');
const selInteres = document.getElementById('filtro-interes');
const contador = document.getElementById('filtro-contador');

// Lee la ciudad y los intereses escritos en cada tarjeta
function datosCarta(carta) {
    return {
        ciudad: carta.querySelector('.ciudad').textContent.trim(),
        intereses: [...carta.querySelectorAll('.gustos span')].map(s => s.textContent.trim())
    };
}

// Añade las opciones ordenadas alfabéticamente a un desplegable
function rellenar(select, valores) {
    [...valores]
        .sort((a, b) => a.localeCompare(b, 'es'))
        .forEach(v => select.add(new Option(v, v)));
}

const ciudades = new Set();
const intereses = new Set();
cartas.forEach(carta => {
    const d = datosCarta(carta);
    ciudades.add(d.ciudad);
    d.intereses.forEach(i => intereses.add(i));
});
rellenar(selCiudad, ciudades);
rellenar(selInteres, intereses);

function filtrar() {
    let visibles = 0;
    cartas.forEach(carta => {
        const d = datosCarta(carta);
        const okCiudad = !selCiudad.value || d.ciudad === selCiudad.value;
        const okInteres = !selInteres.value || d.intereses.includes(selInteres.value);
        carta.hidden = !(okCiudad && okInteres);
        if (!carta.hidden) visibles++;
    });
    contador.textContent = visibles
        ? `Mostrando ${visibles} perfil${visibles === 1 ? '' : 'es'}`
        : 'Ningún perfil coincide con esta combinación.';
}

selCiudad.addEventListener('change', filtrar);
selInteres.addEventListener('change', filtrar);
document.getElementById('filtro-reset').addEventListener('click', () => {
    selCiudad.value = '';
    selInteres.value = '';
    filtrar();
});


/* ---------- 2. Registro de demostración ---------- */

const form = document.getElementById('form-registro');
const resultado = document.getElementById('registro-resultado');
const textoInicial = resultado.textContent;

// El navegador valida los campos; aquí solo se muestra la confirmación
form.addEventListener('submit', e => {
    e.preventDefault(); // no se envía nada
    const d = new FormData(form);
    resultado.textContent = `Formulario válido. Perfil de ejemplo: ${d.get('nombre')}, ${d.get('edad')} años, ${d.get('ciudad')}. Interés principal: ${d.get('interes')}. No se ha guardado ni enviado nada.`;
    resultado.classList.add('ok');
});

form.addEventListener('reset', () => {
    resultado.textContent = textoInicial;
    resultado.classList.remove('ok');
});


/* ---------- 3. Chat ficticio ---------- */

// Cada botón muestra su respuesta preparada y oculta la otra
document.querySelectorAll('[data-respuesta]').forEach(boton => {
    boton.addEventListener('click', () => {
        document.querySelectorAll('.chat-respuesta').forEach(r => r.classList.remove('visible'));
        document.getElementById(boton.dataset.respuesta).classList.add('visible');
    });
});
