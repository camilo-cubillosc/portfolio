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
    descripcion: "Prototipo de web para conocer gente: filtra perfiles por ciudad e interés, permite marcar «me gusta» y valida el formulario de registro antes de enviarlo.",
    tecnologias: ["HTML", "CSS", "JavaScript"],
    aprendizaje: "Combinar dos filtros a la vez con atributos data-* y validar un formulario con mensajes de error propios.",
    enlace: "conecta/",
    codigo: "https://github.com/camilo-cubillosc/portfolio/tree/main/conecta",
    galeria: ["imagenes/conecta.webp"],
    movil: "imagenes/conecta-movil.webp"
  },
  {
    titulo: "3 en Raya",
    categoria: "juego",
    descripcion: "Tres en raya contra la CPU, con marcador de victorias. La máquina primero intenta ganar, después bloquea tu jugada y, si no puede, elige una casilla libre al azar.",
    tecnologias: ["HTML", "CSS", "JavaScript"],
    aprendizaje: "Programar la decisión de la CPU recorriendo las combinaciones ganadoras.",
    enlace: "3-en-raya/",
    codigo: "https://github.com/camilo-cubillosc/portfolio/tree/main/3-en-raya",
    galeria: ["imagenes/3-en-raya.webp"],
    movil: "imagenes/3-en-raya-movil.webp"
  },
  {
    titulo: "Halloween",
    categoria: "tema",
    descripcion: "Catálogo de personajes de terror con buscador por nombre, filtro por categoría y una colección donde guardar tus favoritos.",
    tecnologias: ["HTML", "CSS", "JavaScript"],
    aprendizaje: "Filtrar tarjetas en tiempo real y gestionar la lista de favoritos con arrays (push, filter, includes).",
    enlace: "Halloween/",
    codigo: "https://github.com/camilo-cubillosc/portfolio/tree/main/Halloween",
    galeria: ["imagenes/halloween.webp"],
    movil: "imagenes/halloween-movil.webp"
  },
  {
    titulo: "Universo Marvel",
    categoria: "tema",
    descripcion: "Landing para fans de Marvel con fichas de personajes y lecturas recomendadas, maquetada solo con HTML y CSS.",
    tecnologias: ["HTML", "CSS"],
    aprendizaje: "Maquetar una página larga por secciones con Grid y Flexbox.",
    enlace: "Universo_Marvel/",
    codigo: "https://github.com/camilo-cubillosc/portfolio/tree/main/Universo_Marvel",
    galeria: ["imagenes/universo-marvel.webp"],
    movil: "imagenes/universo-marvel-movil.webp"
  },
  {
    titulo: "Calculadora",
    categoria: "util",
    descripcion: "Calculadora con operaciones básicas y decimales. Funciona con ratón o teclado y avisa si la operación no es válida.",
    tecnologias: ["HTML", "CSS", "JavaScript"],
    aprendizaje: "Maquetar el teclado con CSS Grid y controlar errores con try/catch.",
    enlace: "Calculadora/",
    codigo: "https://github.com/camilo-cubillosc/portfolio/tree/main/Calculadora",
    galeria: ["imagenes/calculadora.webp"],
    movil: "imagenes/calculadora-movil.webp"
  },
  {
    titulo: "Lotería Virtual",
    categoria: "util",
    descripcion: "Simulador de sorteos: elige entre Euromillones, La Primitiva y Bonoloto y genera una combinación ordenada y pintada como bolas.",
    tecnologias: ["HTML", "CSS", "JavaScript"],
    aprendizaje: "Generar números aleatorios sin repetir con arrays y adaptar la misma lógica a tres sorteos con reglas distintas.",
    enlace: "Loteria-Virtual/",
    codigo: "https://github.com/camilo-cubillosc/portfolio/tree/main/Loteria-Virtual",
    galeria: ["imagenes/loteria-virtual.webp"],
    movil: "imagenes/loteria-virtual-movil.webp"
  },
  {
    titulo: "Piedra, papel o tijera",
    categoria: "juego",
    descripcion: "Juego contra la CPU: eliges tu jugada, la máquina saca la suya al azar y un marcador lleva la cuenta de victorias y empates.",
    tecnologias: ["HTML", "CSS", "JavaScript"],
    aprendizaje: "Elegir al azar con Math.random y comparar las dos jugadas con condicionales.",
    enlace: "piedra-papel-tijera/",
    codigo: "https://github.com/camilo-cubillosc/portfolio/tree/main/piedra-papel-tijera",
    galeria: ["imagenes/piedra-papel-tijera.webp"],
    movil: "imagenes/piedra-papel-tijera-movil.webp"
  },
  {
    titulo: "Lanterns",
    categoria: "tema",
    descripcion: "Landing de la serie Lanterns: historia, reparto y los ocho episodios con sinopsis desplegable.",
    tecnologias: ["HTML", "CSS", "JavaScript"],
    aprendizaje: "Usar HTML semántico (section, article, details) y añadir un enlace para saltar al contenido.",
    enlace: "Lanterns/",
    codigo: "https://github.com/camilo-cubillosc/portfolio/tree/main/Lanterns",
    galeria: ["imagenes/lanterns.webp"],
    movil: "imagenes/lanterns-movil.webp"
  }
];
