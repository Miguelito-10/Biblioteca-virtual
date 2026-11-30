// ============================================================
// datos.js  -  INTEGRANTE 1
// Aquí viven los DATOS: la lista de libros y las funciones
// para guardar los préstamos en el navegador (localStorage).
// ============================================================

// Cada libro es un objeto con sus datos.
// Para agregar un libro nuevo, copia una línea y cambia el id (que no se repita).
const libros = [
  { id: 1,  titulo: "Cien años de soledad",                 autor: "Gabriel García Márquez", categoria: "Novela",       anio: 1967 },
  { id: 2,  titulo: "Don Quijote de la Mancha",             autor: "Miguel de Cervantes",    categoria: "Novela",       anio: 1605 },
  { id: 3,  titulo: "El coronel no tiene quien le escriba", autor: "Gabriel García Márquez", categoria: "Novela",       anio: 1961 },
  { id: 4,  titulo: "Clean Code",                           autor: "Robert C. Martin",       categoria: "Programación", anio: 2008 },
  { id: 5,  titulo: "JavaScript: The Good Parts",           autor: "Douglas Crockford",      categoria: "Programación", anio: 2008 },
  { id: 6,  titulo: "Eloquent JavaScript",                  autor: "Marijn Haverbeke",       categoria: "Programación", anio: 2011 },
  { id: 7,  titulo: "Breve historia del tiempo",            autor: "Stephen Hawking",        categoria: "Ciencia",      anio: 1988 },
  { id: 8,  titulo: "El gen egoísta",                       autor: "Richard Dawkins",        categoria: "Ciencia",      anio: 1976 },
  { id: 9,  titulo: "Cosmos",                               autor: "Carl Sagan",             categoria: "Ciencia",      anio: 1980 },
  { id: 10, titulo: "Sapiens",                              autor: "Yuval Noah Harari",      categoria: "Historia",     anio: 2011 },
  { id: 11, titulo: "Las venas abiertas de América Latina", autor: "Eduardo Galeano",        categoria: "Historia",     anio: 1971 },
  { id: 12, titulo: "Armas, gérmenes y acero",              autor: "Jared Diamond",          categoria: "Historia",     anio: 1997 }
];

// Las categorías que existen (deben escribirse igual que en la lista de arriba)
const categorias = ["Programación", "Novela", "Ciencia", "Historia"];

// Cuántos libros puede tener prestados una persona al mismo tiempo
const MAX_PRESTAMOS = 3;

// Cuántos días tiene la persona para devolver un libro
const DIAS_PRESTAMO = 7;

// ------------------------------------------------------------
// Funciones para guardar y leer los préstamos
// localStorage solo guarda texto, por eso usamos JSON:
//   JSON.stringify -> convierte la lista a texto (para guardar)
//   JSON.parse     -> convierte el texto a lista (para leer)
// ------------------------------------------------------------

// Devuelve la lista de préstamos guardados (o una lista vacía si no hay)
function obtenerPrestamos() {
  const texto = localStorage.getItem("prestamos");

  if (texto === null) {
    return [];
  }
  return JSON.parse(texto);
}

// Guarda la lista de préstamos en el navegador
function guardarPrestamos(lista) {
  localStorage.setItem("prestamos", JSON.stringify(lista));
}

// Dice si un libro ya está prestado (true o false)
function estaPrestado(idLibro) {
  const prestamos = obtenerPrestamos();

  for (let i = 0; i < prestamos.length; i++) {
    if (prestamos[i].idLibro === idLibro) {
      return true;
    }
  }
  return false;
}

// Busca un libro por su id y lo devuelve
function buscarLibroPorId(idLibro) {
  return libros.find(function (libro) {
    return libro.id === idLibro;
  });
}

// ------------------------------------------------------------
// Aviso en pantalla (usa las alertas de Bootstrap)
// tipo puede ser: "success" (verde), "warning" (amarillo), "danger" (rojo)
// ------------------------------------------------------------
function mostrarMensaje(texto, tipo) {
  const caja = document.getElementById("mensaje");

  caja.className = "alert alert-" + tipo;
  caja.textContent = texto;

  // A los 3 segundos el aviso se esconde solo
  setTimeout(function () {
    caja.className = "d-none";
  }, 3000);
}
