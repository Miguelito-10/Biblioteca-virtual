// ============================================================
// catalogo.js  -  INTEGRANTE 2
// Dibuja en pantalla: las tarjetas de los libros y el menú de categorías.
//
// Usa cosas de otros archivos:
//   datos.js     -> libros, categorias, estaPrestado()
//   prestamos.js -> prestarLibro()
//   buscador.js  -> cambiarCategoria(), categoriaActiva
// ============================================================

const contenedorLibros = document.getElementById("listaLibros");
const contenedorCategorias = document.getElementById("listaCategorias");

// Recibe una lista de libros y crea una tarjeta por cada uno
function mostrarLibros(lista) {
  // Primero borramos lo que hubiera antes
  contenedorLibros.innerHTML = "";

  // Si no hay libros, avisamos
  if (lista.length === 0) {
    contenedorLibros.innerHTML = '<p class="text-muted">No se encontraron libros.</p>';
    return;
  }

  // Por cada libro, armamos el HTML de su tarjeta
  lista.forEach(function (libro) {
    let boton = "";
    let etiqueta = "";

    if (estaPrestado(libro.id)) {
      etiqueta = '<span class="badge bg-danger">Prestado</span>';
      boton = '<button class="btn btn-secondary btn-sm" disabled>No disponible</button>';
    } else {
      etiqueta = '<span class="badge bg-success">Disponible</span>';
      boton = '<button class="btn btn-primary btn-sm btn-prestar" data-id="' + libro.id + '">Prestar</button>';
    }

    contenedorLibros.innerHTML +=
      '<div class="col-sm-6 col-lg-4">' +
        '<div class="card h-100 tarjeta-libro">' +
          '<div class="portada"><i class="bi bi-book"></i></div>' +
          '<div class="card-body">' +
            '<h5 class="card-title">' + libro.titulo + '</h5>' +
            '<p class="card-text mb-1">' + libro.autor + '</p>' +
            '<small class="text-muted">' + libro.categoria + ' · ' + libro.anio + '</small>' +
          '</div>' +
          '<div class="card-footer d-flex justify-content-between align-items-center">' +
            etiqueta + boton +
          '</div>' +
        '</div>' +
      '</div>';
  });

  // Ahora que los botones ya existen, les ponemos el clic
  const botones = document.querySelectorAll(".btn-prestar");

  botones.forEach(function (boton) {
    boton.addEventListener("click", function () {
      const id = Number(boton.dataset.id); // dataset.id llega como texto, lo pasamos a número
      prestarLibro(id);
    });
  });
}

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
  item.className = "list-group-item list-group-item-action d-flex justify-content-between align-items-center";

  // Si es la categoría elegida, se pinta como activa
  if (nombre === categoriaActiva) {
    item.classList.add("active");
  }

  item.innerHTML = nombre + ' <span class="badge bg-primary rounded-pill">' + cantidad + '</span>';

  item.addEventListener("click", function () {
    cambiarCategoria(nombre);
  });

  contenedorCategorias.appendChild(item);
}
