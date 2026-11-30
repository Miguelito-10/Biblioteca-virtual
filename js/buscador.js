// ============================================================
// buscador.js  -  INTEGRANTE 3
// Se encarga de buscar por texto y de filtrar por categoría.
//
// Usa cosas de otros archivos:
//   datos.js    -> libros
//   catalogo.js -> mostrarLibros(), mostrarCategorias()
//   paginacion.js -> paginar(), reiniciarPagina()
// ============================================================

// Estas variables guardan lo que la persona ha elegido
let textoBusqueda = "";
let categoriaActiva = "Todas";
let ordenActivo = "ninguno";

// Quita las tildes y pasa a minúsculas, para que "garcia" encuentre "García"
function limpiarTexto(texto) {
  return texto.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
}

// Devuelve solo los libros que cumplen la búsqueda Y la categoría elegida
function filtrarLibros() {
  const texto = limpiarTexto(textoBusqueda);

  return libros.filter(function (libro) {
    const coincideTexto =
      limpiarTexto(libro.titulo).includes(texto) ||
      limpiarTexto(libro.autor).includes(texto);

    const coincideCategoria =
      categoriaActiva === "Todas" || libro.categoria === categoriaActiva;

    return coincideTexto && coincideCategoria;
  });
}

// Devuelve una COPIA de la lista ordenada según ordenActivo.
// Usamos slice() para no cambiar el orden de la lista original "libros".
// localeCompare compara textos respetando tildes y la ñ.
function ordenarLibros(lista) {
  const copia = lista.slice();

  switch (ordenActivo) {
    case "titulo-az":
      copia.sort(function (a, b) { return a.titulo.localeCompare(b.titulo, "es"); });
      break;
    case "titulo-za":
      copia.sort(function (a, b) { return b.titulo.localeCompare(a.titulo, "es"); });
      break;
    case "autor-az":
      copia.sort(function (a, b) { return a.autor.localeCompare(b.autor, "es"); });
      break;
    case "anio-nuevo":
      copia.sort(function (a, b) { return b.anio - a.anio; });
      break;
    case "anio-antiguo":
      copia.sort(function (a, b) { return a.anio - b.anio; });
      break;
    // "ninguno": se queda en el orden de datos.js
  }

  return copia;
}

// Filtra, ordena, corta la página actual y la muestra en pantalla
function aplicarFiltros() {
  const resultado = ordenarLibros(filtrarLibros());
  mostrarLibros(paginar(resultado)); // paginacion.js
}

// Se llama cuando se hace clic en una categoría del menú
function cambiarCategoria(nombre) {
  categoriaActiva = nombre;
  reiniciarPagina();
  mostrarCategorias(); // para que se pinte la categoría activa
  aplicarFiltros();
}

// Conecta el formulario de búsqueda (se llama una sola vez desde main.js)
function iniciarBuscador() {
  const formulario = document.getElementById("formBuscar");
  const campo = document.getElementById("inputBuscar");
  const selectorOrden = document.getElementById("ordenLibros");

  // Al cambiar el orden, se vuelve a dibujar el catálogo
  selectorOrden.addEventListener("change", function () {
    ordenActivo = selectorOrden.value;
    reiniciarPagina();
    aplicarFiltros();
  });

  // Al escribir, se busca al instante
  campo.addEventListener("input", function () {
    textoBusqueda = campo.value;
    reiniciarPagina();
    aplicarFiltros();
  });

  // Al pulsar el botón "Buscar" la página no debe recargarse
  formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();
    textoBusqueda = campo.value;
    reiniciarPagina();
    aplicarFiltros();

    // Nos lleva al catálogo para ver los resultados
    document.getElementById("catalogo").scrollIntoView();
  });
}
