/* =========================================================
   LISTA DE PROYECTOS
   Para añadir imágenes a la galería de un proyecto:
   1. Sube las capturas a la carpeta "imagenes" de Neocities
      (por ejemplo imagenes/marvel-2.jpg).
   2. Añade la ruta dentro de "galeria", separada por comas.
   Para añadir un proyecto nuevo, copia un bloque { ... } entero.
   "movil" es la captura en teléfono: se muestra dentro del móvil al abrir el proyecto.
   Categorías: "juego", "util" (herramientas) o "tema" (webs temáticas).
   "destacado: true" hace la tarjeta más grande (solo la primera, para que la rejilla de 3 columnas quede completa).
   ========================================================= */

const PROYECTOS = [
  {
    titulo: "Conecta",
    categoria: "tema",
    destacado: true,
    descripcion: "Prototipo de web para conocer gente: filtra perfiles por ciudad e interés, permite marcar «me gusta» y valida el formulario de registro.",
    tecnologias: ["HTML", "CSS", "JavaScript"],
    aprendizaje: "Combinar dos filtros a la vez con atributos data-* y validar un formulario con mensajes propios.",
    enlace: "conecta/",
    codigo: "https://github.com/camilo-cubillosc/portfolio/tree/main/conecta",
    galeria: ["imagenes/conecta.jpg"],
    movil: "imagenes/conecta-movil.jpg"
  },
  {
    titulo: "3 en Raya",
    categoria: "juego",
    descripcion: "Tres en raya contra la CPU, con marcador de victorias. La máquina primero intenta ganar, después bloquea tu jugada y, si no puede, elige una casilla libre al azar.",
    tecnologias: ["JavaScript", "CSS"],
    aprendizaje: "Programar la decisión de la CPU recorriendo las combinaciones ganadoras.",
    enlace: "3-en-raya/",
    codigo: "https://github.com/camilo-cubillosc/portfolio/tree/main/3-en-raya",
    galeria: ["imagenes/3-en-raya.jpg"],
    movil: "imagenes/3-en-raya-movil.jpg"
  },
  {
    titulo: "Halloween",
    categoria: "tema",
    descripcion: "Catálogo de personajes de terror con buscador por nombre, filtro por categoría y una colección donde guardar tus favoritos.",
    tecnologias: ["JavaScript", "HTML", "CSS"],
    aprendizaje: "Filtrar tarjetas en tiempo real y mantener una lista con arrays (push, filter, includes).",
    enlace: "Halloween/",
    codigo: "https://github.com/camilo-cubillosc/portfolio/tree/main/Halloween",
    galeria: ["imagenes/halloween.jpg"],
    movil: "imagenes/halloween-movil.jpg"
  },
  {
    titulo: "Universo Marvel",
    categoria: "tema",
    descripcion: "Landing de fans del universo Marvel: navegación, tarjetas y fichas de personajes y lecturas recomendadas, maquetada solo con HTML y CSS.",
    tecnologias: ["HTML", "CSS"],
    aprendizaje: "Maquetar una página larga por secciones con Grid y Flexbox.",
    enlace: "Universo_Marvel/",
    codigo: "https://github.com/camilo-cubillosc/portfolio/tree/main/Universo_Marvel",
    galeria: ["imagenes/universo-marvel.jpg"],
    movil: "imagenes/universo-marvel-movil.jpg"
  },
  {
    titulo: "Calculadora",
    categoria: "util",
    descripcion: "Calculadora con las operaciones básicas y decimales: se usa con el ratón o con el teclado y avisa si la operación no es válida.",
    tecnologias: ["JavaScript", "CSS"],
    aprendizaje: "Maquetar el teclado con CSS Grid y controlar errores con try/catch.",
    enlace: "Calculadora/",
    codigo: "https://github.com/camilo-cubillosc/portfolio/tree/main/Calculadora",
    galeria: ["imagenes/calculadora.jpg"],
    movil: "imagenes/calculadora-movil.jpg"
  },
  {
    titulo: "Lotería Virtual",
    categoria: "util",
    descripcion: "Simulador de sorteos: elige entre Euromillones, La Primitiva y Bonoloto y genera una combinación ordenada y pintada como bolas.",
    tecnologias: ["JavaScript", "CSS"],
    aprendizaje: "Generar números aleatorios sin repetir con arrays y reunir tres sorteos en una sola web.",
    enlace: "Loteria-Virtual/",
    codigo: "https://github.com/camilo-cubillosc/portfolio/tree/main/Loteria-Virtual",
    galeria: ["imagenes/loteria-virtual.jpg"],
    movil: "imagenes/loteria-virtual-movil.jpg"
  },
  {
    titulo: "Piedra, papel o tijera",
    categoria: "juego",
    descripcion: "Piedra, papel o tijera contra la CPU: eliges tu jugada, la máquina saca la suya al azar y un marcador lleva la cuenta de victorias y empates.",
    tecnologias: ["JavaScript", "CSS"],
    aprendizaje: "Elegir al azar con Math.random y comparar las dos jugadas con condicionales.",
    enlace: "piedra-papel-tijera/",
    codigo: "https://github.com/camilo-cubillosc/portfolio/tree/main/piedra-papel-tijera",
    galeria: ["imagenes/piedra-papel-tijera.jpg"],
    movil: "imagenes/piedra-papel-tijera-movil.jpg"
  },
  {
    titulo: "Lanterns",
    categoria: "tema",
    descripcion: "Landing de la serie Lanterns: historia, reparto y los ocho episodios con sinopsis desplegable, más un enlace para saltar al contenido.",
    tecnologias: ["HTML", "CSS", "JavaScript"],
    aprendizaje: "Usar HTML semántico (section, article, details) y cuidar la accesibilidad.",
    enlace: "Lanterns/",
    codigo: "https://github.com/camilo-cubillosc/portfolio/tree/main/Lanterns",
    galeria: ["imagenes/lanterns.jpg"],
    movil: "imagenes/lanterns-movil.jpg"
  }
];
