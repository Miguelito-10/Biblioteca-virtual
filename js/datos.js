// ============================================================
// datos.js  -  INTEGRANTE 1
// Aquí viven los DATOS: la lista de libros y las funciones
// para guardar préstamos, favoritos y libros nuevos en el
// navegador (localStorage).
// ============================================================

// Cada libro es un objeto con sus datos.
// Para agregar un libro fijo, copia uno y cambia el id (que no se repita).
// Los libros que se agregan desde el formulario se guardan aparte (ver más abajo).
const libros = [
  { id: 1,  titulo: "Cien años de soledad",                 autor: "Gabriel García Márquez", categoria: "Novela",       anio: 1967, paginas: 471,
    sinopsis: "La historia de siete generaciones de la familia Buendía en el pueblo imaginario de Macondo, donde lo fantástico se mezcla con lo cotidiano." },
  { id: 2,  titulo: "Don Quijote de la Mancha",             autor: "Miguel de Cervantes",    categoria: "Novela",       anio: 1605, paginas: 1250,
    sinopsis: "Un hidalgo que ha leído demasiados libros de caballerías decide hacerse caballero andante y recorre La Mancha junto a su escudero Sancho Panza." },
  { id: 3,  titulo: "El coronel no tiene quien le escriba", autor: "Gabriel García Márquez", categoria: "Novela",       anio: 1961, paginas: 104,
    sinopsis: "Un viejo coronel espera durante años la carta que le confirme la pensión prometida, mientras cuida un gallo de pelea junto a su esposa enferma." },
  { id: 4,  titulo: "Clean Code",                           autor: "Robert C. Martin",       categoria: "Programación", anio: 2008, paginas: 464,
    sinopsis: "Principios y ejemplos prácticos para escribir código legible y fácil de mantener: nombres claros, funciones pequeñas y pruebas." },
  { id: 5,  titulo: "JavaScript: The Good Parts",           autor: "Douglas Crockford",      categoria: "Programación", anio: 2008, paginas: 176,
    sinopsis: "Una guía breve que separa las partes más sólidas del lenguaje JavaScript de las que conviene evitar." },
  { id: 6,  titulo: "Eloquent JavaScript",                  autor: "Marijn Haverbeke",       categoria: "Programación", anio: 2011, paginas: 472,
    sinopsis: "Introducción completa a la programación con JavaScript, desde lo básico hasta el navegador y Node.js, con ejercicios en cada capítulo." },
  { id: 7,  titulo: "Breve historia del tiempo",            autor: "Stephen Hawking",        categoria: "Ciencia",      anio: 1988, paginas: 256,
    sinopsis: "Explica para todo público el origen y el destino del universo: el big bang, los agujeros negros y la naturaleza del tiempo." },
  { id: 8,  titulo: "El gen egoísta",                       autor: "Richard Dawkins",        categoria: "Ciencia",      anio: 1976, paginas: 360,
    sinopsis: "Propone mirar la evolución desde el punto de vista de los genes, que usan a los seres vivos para copiarse a sí mismos." },
  { id: 9,  titulo: "Cosmos",                               autor: "Carl Sagan",             categoria: "Ciencia",      anio: 1980, paginas: 365,
    sinopsis: "Un recorrido por la historia de la ciencia y el lugar del ser humano en el universo, contado con curiosidad y asombro." },
  { id: 10, titulo: "Sapiens",                              autor: "Yuval Noah Harari",      categoria: "Historia",     anio: 2011, paginas: 496,
    sinopsis: "Repasa la historia de la humanidad desde los primeros Homo sapiens hasta hoy: la revolución cognitiva, la agrícola y la científica." },
  { id: 11, titulo: "Las venas abiertas de América Latina", autor: "Eduardo Galeano",        categoria: "Historia",     anio: 1971, paginas: 400,
    sinopsis: "Analiza cinco siglos de explotación económica de América Latina, desde la colonia hasta el siglo XX." },
  { id: 12, titulo: "Armas, gérmenes y acero",              autor: "Jared Diamond",          categoria: "Historia",     anio: 1997, paginas: 528,
    sinopsis: "Busca explicar por qué algunas sociedades dominaron a otras, a partir de la geografía, la agricultura y las enfermedades." }
];

// Las categorías que existen (deben escribirse igual que en la lista de arriba)
const categorias = ["Programación", "Novela", "Ciencia", "Historia"];

// Cuántos libros puede tener prestados una persona al mismo tiempo
const MAX_PRESTAMOS = 3;

// Cuántos días tiene la persona para devolver un libro
const DIAS_PRESTAMO = 7;

// ------------------------------------------------------------
// Leer y guardar listas en localStorage
// localStorage solo guarda texto, por eso usamos JSON:
//   JSON.stringify -> convierte la lista a texto (para guardar)
//   JSON.parse     -> convierte el texto a lista (para leer)
// ------------------------------------------------------------

// Devuelve la lista guardada con esa clave (o una lista vacía si no hay)
function leerLista(clave) {
  const texto = localStorage.getItem(clave);

  if (texto === null) {
    return [];
  }
  return JSON.parse(texto);
}

// Guarda una lista con esa clave
function guardarLista(clave, lista) {
  localStorage.setItem(clave, JSON.stringify(lista));
}

// Préstamos: [{ idLibro: 3, fecha: "2026-11-29T..." }, ...]
function obtenerPrestamos()        { return leerLista("prestamos"); }
function guardarPrestamos(lista)   { guardarLista("prestamos", lista); }

// Favoritos: solo los ids, por ejemplo [2, 7, 10]
function obtenerFavoritos()        { return leerLista("favoritos"); }
function guardarFavoritos(lista)   { guardarLista("favoritos", lista); }

// Historial de devoluciones: [{ idLibro, titulo, autor, fechaPrestamo, fechaDevolucion, aTiempo }, ...]
function obtenerHistorial()        { return leerLista("historial"); }
function guardarHistorial(lista)   { guardarLista("historial", lista); }

// Libros agregados con el formulario
function obtenerLibrosAgregados()      { return leerLista("librosAgregados"); }
function guardarLibrosAgregados(lista) { guardarLista("librosAgregados", lista); }

// Al cargar la página, sumamos a la lista los libros que se agregaron antes
obtenerLibrosAgregados().forEach(function (libro) {
  libros.push(libro);

  if (!categorias.includes(libro.categoria)) {
    categorias.push(libro.categoria);
  }
});

// ------------------------------------------------------------
// Consultas
// ------------------------------------------------------------

// Dice si un libro ya está prestado (true o false)
function estaPrestado(idLibro) {
  return obtenerPrestamos().some(function (prestamo) {
    return prestamo.idLibro === idLibro;
  });
}

// Dice si un libro está en favoritos (true o false)
function esFavorito(idLibro) {
  return obtenerFavoritos().includes(idLibro);
}

// Busca un libro por su id y lo devuelve (o undefined si no existe)
function buscarLibroPorId(idLibro) {
  return libros.find(function (libro) {
    return libro.id === idLibro;
  });
}

// ------------------------------------------------------------
// Agregar y eliminar libros (los usa js/formulario.js y js/detalle.js)
// ------------------------------------------------------------

// Crea un libro nuevo, lo guarda y lo devuelve.
// "datos" trae: titulo, autor, categoria, anio, paginas, sinopsis
function agregarLibro(datos) {
  // El id nuevo es el mayor que exista + 1, así nunca se repite
  let mayorId = 0;
  libros.forEach(function (libro) {
    if (libro.id > mayorId) {
      mayorId = libro.id;
    }
  });

  const libro = {
    id: mayorId + 1,
    titulo: datos.titulo,
    autor: datos.autor,
    categoria: datos.categoria,
    anio: datos.anio,
    paginas: datos.paginas,
    sinopsis: datos.sinopsis,
    agregado: true // marca para saber que se puede eliminar
  };

  libros.push(libro);

  if (!categorias.includes(libro.categoria)) {
    categorias.push(libro.categoria);
  }

  const agregados = obtenerLibrosAgregados();
  agregados.push(libro);
  guardarLibrosAgregados(agregados);

  return libro;
}

// Elimina un libro agregado con el formulario. Los libros fijos no se pueden borrar.
// Devuelve true si se eliminó.
function eliminarLibro(idLibro) {
  const indice = libros.findIndex(function (libro) {
    return libro.id === idLibro;
  });

  if (indice === -1 || !libros[indice].agregado) {
    return false;
  }

  const categoria = libros[indice].categoria;
  libros.splice(indice, 1);

  // Lo quitamos también de lo guardado y de favoritos
  guardarLibrosAgregados(obtenerLibrosAgregados().filter(function (libro) {
    return libro.id !== idLibro;
  }));
  guardarFavoritos(obtenerFavoritos().filter(function (id) {
    return id !== idLibro;
  }));

  // Si su categoría se quedó sin libros, la quitamos del menú
  const quedanLibros = libros.some(function (libro) {
    return libro.categoria === categoria;
  });
  if (!quedanLibros) {
    categorias.splice(categorias.indexOf(categoria), 1);
  }

  return true;
}

// ------------------------------------------------------------
// Seguridad: los libros nuevos los escribe la persona usuaria.
// Antes de meter su texto en innerHTML lo "escapamos", para que
// algo como <script> se muestre como texto y no se ejecute.
// ------------------------------------------------------------
function escaparHTML(texto) {
  return String(texto)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// ------------------------------------------------------------
// Aviso flotante en la esquina de la pantalla
// tipo puede ser: "success" (verde), "warning" (amarillo), "danger" (rojo)
// Los estilos están en styles.css (.aviso-exito, .aviso-advertencia, .aviso-error)
// ------------------------------------------------------------
const CLASES_AVISO = {
  success: "aviso-exito",
  warning: "aviso-advertencia",
  danger: "aviso-error"
};

let temporizadorMensaje = null;

function mostrarMensaje(texto, tipo) {
  const caja = document.getElementById("mensaje");

  caja.className = "aviso " + CLASES_AVISO[tipo];
  caja.textContent = texto;

  // A los 3 segundos el aviso se esconde solo
  // (si llega otro aviso antes, reiniciamos la cuenta)
  clearTimeout(temporizadorMensaje);
  temporizadorMensaje = setTimeout(function () {
    caja.className = "oculto";
  }, 3000);
}
