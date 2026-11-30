// ============================================================
// main.js
// Arranca la página y une los demás archivos.
// Este archivo debe cargarse SIEMPRE al final en el index.html.
// ============================================================

// Vuelve a dibujar las partes de la página que cambian
// (se llama después de prestar, devolver, marcar favorito, agregar o eliminar)
function actualizarTodo() {
  aplicarFiltros();       // buscador.js -> paginacion.js -> catalogo.js
  mostrarPrestamos();     // prestamos.js
  mostrarHistorial();     // historial.js
  mostrarFavoritos();     // favoritos.js
  mostrarEstadisticas();  // estadisticas.js
  refrescarDetalle();     // detalle.js (solo si la ventana está abierta)
}

// Menú ☰ para celulares: abre y cierra la lista de enlaces
function iniciarMenu() {
  const boton = document.getElementById("btnMenu");
  const menu = document.getElementById("menuPrincipal");

  boton.addEventListener("click", function () {
    const abierto = menu.classList.toggle("abierto");
    boton.setAttribute("aria-expanded", abierto);
    boton.setAttribute("aria-label", abierto ? "Cerrar menú" : "Abrir menú");
  });

  // Al tocar un enlace, el menú se cierra solo
  menu.addEventListener("click", function (evento) {
    if (evento.target.closest("a")) {
      menu.classList.remove("abierto");
      boton.setAttribute("aria-expanded", "false");
      boton.setAttribute("aria-label", "Abrir menú");
    }
  });
}

// Cuando la página termina de cargar, ponemos todo en marcha
document.addEventListener("DOMContentLoaded", function () {
  iniciarTema();          // tema.js
  iniciarMenu();          // aquí arriba
  mostrarCategorias();    // catalogo.js
  iniciarBuscador();      // buscador.js
  iniciarPaginacion();    // paginacion.js
  iniciarHistorial();     // historial.js
  iniciarFavoritos();     // favoritos.js
  iniciarDetalle();       // detalle.js
  iniciarFormulario();    // formulario.js
  actualizarTodo();
});
