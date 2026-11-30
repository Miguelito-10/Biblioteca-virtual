// ============================================================
// favoritos.js
// Marcar libros con ♥ y mostrar la sección "Mis favoritos".
//
// Usa cosas de otros archivos:
//   datos.js   -> obtenerFavoritos(), guardarFavoritos(), buscarLibroPorId(),
//                 estaPrestado(), escaparHTML(), mostrarMensaje()
//   detalle.js -> abrirDetalle()
//   main.js    -> actualizarTodo()
// ============================================================

// Si el libro es favorito lo quita; si no, lo agrega
function alternarFavorito(idLibro) {
  const libro = buscarLibroPorId(idLibro);
  let favoritos = obtenerFavoritos();

  if (favoritos.includes(idLibro)) {
    favoritos = favoritos.filter(function (id) {
      return id !== idLibro;
    });
    mostrarMensaje('Quitaste "' + libro.titulo + '" de favoritos.', "warning");
  } else {
    favoritos.push(idLibro);
    mostrarMensaje('Agregaste "' + libro.titulo + '" a favoritos.', "success");
  }

  guardarFavoritos(favoritos);
  actualizarTodo();
}

// Dibuja la lista "Mis favoritos" y el contador del menú
function mostrarFavoritos() {
  const lista = document.getElementById("listaFavoritos");
  const sinFavoritos = document.getElementById("sinFavoritos");

  // Pasamos de ids a libros, y quitamos los que ya no existan
  const librosFavoritos = obtenerFavoritos()
    .map(buscarLibroPorId)
    .filter(function (libro) { return libro !== undefined; });

  document.getElementById("contadorFavoritos").textContent = librosFavoritos.length;

  if (librosFavoritos.length === 0) {
    sinFavoritos.classList.remove("oculto");
    lista.innerHTML = "";
    return;
  }

  sinFavoritos.classList.add("oculto");

  let html = "";
  librosFavoritos.forEach(function (libro) {
    const estado = estaPrestado(libro.id)
      ? '<span class="estado estado-vencido">Prestado</span>'
      : '<span class="estado estado-ok">Disponible</span>';

    html +=
      '<li class="item-favorito">' +
        '<span class="corazon">♥</span>' +
        '<div class="info-favorito">' +
          "<strong>" + escaparHTML(libro.titulo) + "</strong>" +
          "<small>" + escaparHTML(libro.autor) + "</small>" +
        "</div>" +
        estado +
        '<button type="button" class="boton boton-chico boton-principal" data-accion="detalle" data-id="' + libro.id + '">Ver</button>' +
        '<button type="button" class="boton boton-chico boton-peligro" data-accion="quitar" data-id="' + libro.id + '">Quitar</button>' +
      "</li>";
  });

  lista.innerHTML = html;
}

// Conecta los botones de la lista (se llama una sola vez desde main.js)
function iniciarFavoritos() {
  document.getElementById("listaFavoritos").addEventListener("click", function (evento) {
    const boton = evento.target.closest("[data-accion]");
    if (!boton) {
      return;
    }

    const id = Number(boton.dataset.id);

    if (boton.dataset.accion === "detalle") {
      abrirDetalle(id);
    } else if (boton.dataset.accion === "quitar") {
      alternarFavorito(id);
    }
  });
}
