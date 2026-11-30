// ============================================================
// catalogo.js  -  INTEGRANTE 2
// Dibuja en pantalla: las tarjetas de los libros y el menú de categorías.
//
// Usa cosas de otros archivos:
//   datos.js     -> libros, categorias, estaPrestado(), esFavorito(), escaparHTML()
//   prestamos.js -> prestarLibro()
//   favoritos.js -> alternarFavorito()
//   detalle.js   -> abrirDetalle()
//   buscador.js  -> cambiarCategoria(), categoriaActiva
// ============================================================

// Silueta de un libro abierto, dibujada con líneas (SVG).
// "currentColor" hace que tome el color de texto del elemento que la contiene.
const ICONO_LIBRO =
  '<svg class="icono-libro" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" ' +
  'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M12 6.5C8 4 4.5 4 2 5.5v13C4.5 17 8 17 12 19.5z"/>' +
    '<path d="M12 6.5C16 4 19.5 4 22 5.5v13c-2.5-1.5-6-1.5-10 1z"/>' +
  "</svg>";

const contenedorLibros = document.getElementById("listaLibros");
const contenedorCategorias = document.getElementById("listaCategorias");

// Recibe una lista de libros y crea una tarjeta por cada uno
function mostrarLibros(lista) {
  // Si no hay libros, avisamos
  if (lista.length === 0) {
    contenedorLibros.innerHTML = '<p class="texto-suave">No se encontraron libros.</p>';
    return;
  }

  let html = "";

  lista.forEach(function (libro) {
    const titulo = escaparHTML(libro.titulo);
    const prestado = estaPrestado(libro.id);
    const favorito = esFavorito(libro.id);

    let etiqueta = "";
    let botonPrestar = "";

    if (prestado) {
      etiqueta = '<span class="estado estado-vencido">Prestado</span>';
      botonPrestar = '<button type="button" class="boton boton-chico" disabled>No disponible</button>';
    } else {
      etiqueta = '<span class="estado estado-ok">Disponible</span>';
      botonPrestar = '<button type="button" class="boton boton-chico boton-principal" data-accion="prestar" data-id="' + libro.id + '">Prestar</button>';
    }

    const textoFavorito = favorito ? "Quitar de favoritos" : "Agregar a favoritos";
    const botonFavorito =
      '<button type="button" class="boton-favorito' + (favorito ? " activo" : "") + '"' +
      ' data-accion="favorito" data-id="' + libro.id + '"' +
      ' title="' + textoFavorito + '" aria-label="' + textoFavorito + '" aria-pressed="' + favorito + '">' +
      (favorito ? "♥" : "♡") +
      "</button>";

    const marcaNuevo = libro.agregado ? ' <span class="marca-nuevo">Nuevo</span>' : "";

    html +=
      '<article class="tarjeta tarjeta-libro">' +
        '<button type="button" class="portada" data-accion="detalle" data-id="' + libro.id + '" aria-label="Ver detalle de ' + titulo + '">' + ICONO_LIBRO + "</button>" +
        '<div class="tarjeta-cuerpo">' +
          '<div class="titulo-tarjeta">' +
            "<h3>" + titulo + marcaNuevo + "</h3>" +
            botonFavorito +
          "</div>" +
          '<p class="autor">' + escaparHTML(libro.autor) + "</p>" +
          '<small class="texto-suave">' + escaparHTML(libro.categoria) + " · " + libro.anio + "</small>" +
          '<button type="button" class="enlace-detalle" data-accion="detalle" data-id="' + libro.id + '">Ver detalle →</button>' +
        "</div>" +
        '<div class="tarjeta-pie">' +
          etiqueta + botonPrestar +
        "</div>" +
      "</article>";
  });

  contenedorLibros.innerHTML = html;
}

// Un solo "escuchador" de clics para TODAS las tarjetas (delegación de eventos).
// Como las tarjetas se borran y se vuelven a crear, es más fácil escuchar en el
// contenedor y mirar qué botón se tocó gracias a su data-accion.
contenedorLibros.addEventListener("click", function (evento) {
  const boton = evento.target.closest("[data-accion]");
  if (!boton) {
    return;
  }

  const id = Number(boton.dataset.id); // dataset.id llega como texto, lo pasamos a número

  if (boton.dataset.accion === "prestar") {
    prestarLibro(id);
  } else if (boton.dataset.accion === "favorito") {
    alternarFavorito(id);
  } else if (boton.dataset.accion === "detalle") {
    abrirDetalle(id);
  }
});

// Dibuja el menú de categorías con la cantidad de libros de cada una
function mostrarCategorias() {
  contenedorCategorias.innerHTML = "";

  // Primero la opción "Todas"
  crearItemCategoria("Todas", libros.length);

  // Luego una opción por cada categoría
  categorias.forEach(function (nombre) {
    const cantidad = libros.filter(function (libro) {
      return libro.categoria === nombre;
    }).length;

    crearItemCategoria(nombre, cantidad);
  });
}

// Crea UN elemento del menú de categorías
function crearItemCategoria(nombre, cantidad) {
  const item = document.createElement("button");
  item.type = "button";
  item.className = "item-categoria";

  // Si es la categoría elegida, se pinta como activa
  if (nombre === categoriaActiva) {
    item.classList.add("activa");
    item.setAttribute("aria-current", "true");
  }

  item.innerHTML = "<span>" + escaparHTML(nombre) + '</span> <span class="contador">' + cantidad + "</span>";

  item.addEventListener("click", function () {
    cambiarCategoria(nombre);
  });

  contenedorCategorias.appendChild(item);
}
