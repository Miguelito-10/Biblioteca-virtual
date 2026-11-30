// ============================================================
// paginacion.js
// Divide el catálogo en páginas de LIBROS_POR_PAGINA libros
// y dibuja los botones « Anterior · 1 2 3 · Siguiente ».
//
// Usa cosas de otros archivos:
//   buscador.js -> aplicarFiltros(), filtrarLibros(), ordenarLibros()
// ============================================================

const LIBROS_POR_PAGINA = 6;
let paginaActual = 1;

// Recibe la lista completa (ya filtrada y ordenada) y devuelve
// solo los libros de la página actual. También dibuja los botones.
function paginar(lista) {
  const totalPaginas = Math.max(1, Math.ceil(lista.length / LIBROS_POR_PAGINA));

  // Si la página actual ya no existe (por ejemplo, tras filtrar), vamos a la última
  if (paginaActual > totalPaginas) {
    paginaActual = totalPaginas;
  }

  const inicio = (paginaActual - 1) * LIBROS_POR_PAGINA;
  dibujarPaginacion(lista.length, totalPaginas);

  return lista.slice(inicio, inicio + LIBROS_POR_PAGINA);
}

// Dibuja el texto "Mostrando 1–6 de 12" y los botones de página
function dibujarPaginacion(totalLibros, totalPaginas) {
  const caja = document.getElementById("paginacion");

  // Si todo cabe en una página, no hace falta paginación
  if (totalPaginas <= 1) {
    caja.innerHTML = "";
    return;
  }

  const desde = (paginaActual - 1) * LIBROS_POR_PAGINA + 1;
  const hasta = Math.min(paginaActual * LIBROS_POR_PAGINA, totalLibros);

  let botones =
    '<button type="button" class="boton boton-chico" data-pagina="' + (paginaActual - 1) + '"' +
    (paginaActual === 1 ? " disabled" : "") + ">« Anterior</button>";

  for (let numero = 1; numero <= totalPaginas; numero++) {
    if (numero === paginaActual) {
      botones += '<button type="button" class="boton boton-chico boton-principal" aria-current="page" disabled>' + numero + "</button>";
    } else {
      botones += '<button type="button" class="boton boton-chico" data-pagina="' + numero + '" aria-label="Ir a la página ' + numero + '">' + numero + "</button>";
    }
  }

  botones +=
    '<button type="button" class="boton boton-chico" data-pagina="' + (paginaActual + 1) + '"' +
    (paginaActual === totalPaginas ? " disabled" : "") + ">Siguiente »</button>";

  caja.innerHTML =
    '<span class="texto-suave">Mostrando ' + desde + "–" + hasta + " de " + totalLibros + "</span>" +
    '<div class="botones-pagina">' + botones + "</div>";
}

// Cambia de página y sube al inicio del catálogo
function irAPagina(numero) {
  paginaActual = numero;
  aplicarFiltros();
  document.getElementById("catalogo").scrollIntoView();
}

// Vuelve a la página 1 (se usa al buscar, filtrar u ordenar)
function reiniciarPagina() {
  paginaActual = 1;
}

// Pone la página donde aparece un libro (se usa al agregar uno nuevo)
function irALibro(idLibro) {
  const lista = ordenarLibros(filtrarLibros());
  const posicion = lista.findIndex(function (libro) {
    return libro.id === idLibro;
  });

  if (posicion !== -1) {
    paginaActual = Math.floor(posicion / LIBROS_POR_PAGINA) + 1;
  }
}

// Conecta los botones (se llama una sola vez desde main.js)
function iniciarPaginacion() {
  document.getElementById("paginacion").addEventListener("click", function (evento) {
    const boton = evento.target.closest("[data-pagina]");
    if (boton && !boton.disabled) {
      irAPagina(Number(boton.dataset.pagina));
    }
  });
}
