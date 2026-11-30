// ============================================================
// main.js
// Arranca la página y une los demás archivos.
// Este archivo debe cargarse SIEMPRE al final en el index.html.
// ============================================================

// Vuelve a dibujar las partes de la página que cambian
// (la usan prestarLibro() y devolverLibro() después de cada cambio)
function actualizarTodo() {
  aplicarFiltros();      // buscador.js -> catalogo.js
  mostrarPrestamos();    // prestamos.js
}

// Cuando la página termina de cargar, ponemos todo en marcha
document.addEventListener("DOMContentLoaded", function () {
  iniciarTema();         // tema.js
  mostrarCategorias();   // catalogo.js
  iniciarBuscador();     // buscador.js
  actualizarTodo();
});
