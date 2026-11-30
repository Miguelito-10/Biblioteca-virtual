// ============================================================
// detalle.js
// Ventana con toda la información de un libro.
// Usa la etiqueta <dialog> de HTML, que ya trae:
//   - showModal() para abrirla encima de la página
//   - close() para cerrarla
//   - la tecla Esc para cerrarla sin escribir código
//
// Usa cosas de otros archivos:
//   datos.js     -> buscarLibroPorId(), estaPrestado(), esFavorito(),
//                   obtenerPrestamos(), eliminarLibro(), escaparHTML(),
//                   mostrarMensaje(), DIAS_PRESTAMO
//   prestamos.js -> prestarLibro(), devolverLibro(), leerFecha(),
//                   sumarDias(), formatearFecha()
//   favoritos.js -> alternarFavorito()
//   catalogo.js  -> mostrarCategorias()
//   buscador.js  -> categoriaActiva
//   main.js      -> actualizarTodo()
// ============================================================

const dialogoDetalle = document.getElementById("dialogoDetalle");
const contenidoDetalle = document.getElementById("contenidoDetalle");

// Id del libro que se está mostrando (null = ventana cerrada)
let idDetalle = null;

// Abre la ventana con el libro indicado
function abrirDetalle(idLibro) {
  idDetalle = idLibro;
  dibujarDetalle();
  dialogoDetalle.showModal();
}

// Cierra la ventana
function cerrarDetalle() {
  dialogoDetalle.close();
}

// Si la ventana está abierta, la vuelve a dibujar (la llama actualizarTodo)
function refrescarDetalle() {
  if (dialogoDetalle.open) {
    dibujarDetalle();
  }
}

// Escribe dentro de la ventana los datos del libro
function dibujarDetalle() {
  const libro = buscarLibroPorId(idDetalle);

  // Si el libro ya no existe (por ejemplo, se acaba de eliminar), cerramos
  if (!libro) {
    cerrarDetalle();
    return;
  }

  const prestado = estaPrestado(libro.id);
  const favorito = esFavorito(libro.id);

  // Texto del estado: si está prestado, mostramos hasta cuándo
  let estado = '<span class="estado estado-ok">Disponible</span>';
  if (prestado) {
    const prestamo = obtenerPrestamos().find(function (p) {
      return p.idLibro === libro.id;
    });
    const limite = sumarDias(leerFecha(prestamo.fecha), DIAS_PRESTAMO);
    estado = '<span class="estado estado-vencido">Prestado</span> hasta el ' + formatearFecha(limite);
  }

  const botonPrestamo = prestado
    ? '<button type="button" class="boton boton-peligro" data-accion="devolver">Devolver</button>'
    : '<button type="button" class="boton boton-principal" data-accion="prestar">Prestar</button>';

  const botonFavorito =
    '<button type="button" class="boton" data-accion="favorito">' +
    (favorito ? "♥ Quitar de favoritos" : "♡ Agregar a favoritos") +
    "</button>";

  // Solo los libros agregados con el formulario se pueden eliminar
  const botonEliminar = libro.agregado
    ? '<button type="button" class="boton boton-peligro" data-accion="eliminar">Eliminar libro</button>'
    : "";

  contenidoDetalle.innerHTML =
    '<button type="button" class="cerrar-dialogo" data-accion="cerrar" aria-label="Cerrar">×</button>' +
    '<div class="portada portada-grande">' + ICONO_LIBRO + "</div>" + // ICONO_LIBRO está en catalogo.js
    '<div class="cuerpo-dialogo">' +
      '<h2 id="detalleTitulo">' + escaparHTML(libro.titulo) + "</h2>" +
      '<p class="autor-detalle">' + escaparHTML(libro.autor) + "</p>" +
      '<dl class="datos-detalle">' +
        "<dt>Categoría</dt><dd>" + escaparHTML(libro.categoria) + "</dd>" +
        "<dt>Año</dt><dd>" + libro.anio + "</dd>" +
        "<dt>Páginas</dt><dd>" + (libro.paginas ? libro.paginas : "—") + "</dd>" +
        "<dt>Estado</dt><dd>" + estado + "</dd>" +
      "</dl>" +
      '<p class="sinopsis">' + (libro.sinopsis ? escaparHTML(libro.sinopsis) : "<em>Este libro no tiene sinopsis.</em>") + "</p>" +
      '<div class="acciones-dialogo">' +
        botonPrestamo + botonFavorito + botonEliminar +
      "</div>" +
    "</div>";
}

// Borra un libro agregado, después de preguntar
function eliminarDesdeDetalle(libro) {
  if (estaPrestado(libro.id)) {
    mostrarMensaje("Devuelve el libro antes de eliminarlo.", "warning");
    return;
  }

  if (!confirm('¿Seguro que quieres eliminar "' + libro.titulo + '"?')) {
    return;
  }

  eliminarLibro(libro.id);

  // Si estábamos viendo su categoría y ya no existe, volvemos a "Todas"
  if (categoriaActiva !== "Todas" && !categorias.includes(categoriaActiva)) {
    categoriaActiva = "Todas";
  }

  cerrarDetalle();
  mostrarCategorias();
  llenarOpcionesCategorias(); // formulario.js
  actualizarTodo();
  mostrarMensaje('Eliminaste "' + libro.titulo + '".', "success");
}

// Conecta los botones de la ventana (se llama una sola vez desde main.js)
function iniciarDetalle() {
  dialogoDetalle.addEventListener("click", function (evento) {
    // Clic en el fondo oscuro (fuera de la caja) = cerrar
    if (evento.target === dialogoDetalle) {
      cerrarDetalle();
      return;
    }

    const boton = evento.target.closest("[data-accion]");
    if (!boton) {
      return;
    }

    const libro = buscarLibroPorId(idDetalle);
    const accion = boton.dataset.accion;

    if (accion === "cerrar") {
      cerrarDetalle();
    } else if (accion === "prestar") {
      prestarLibro(libro.id);
    } else if (accion === "devolver") {
      devolverLibro(libro.id);
    } else if (accion === "favorito") {
      alternarFavorito(libro.id);
    } else if (accion === "eliminar") {
      eliminarDesdeDetalle(libro);
    }
  });

  // Cuando se cierra (con la X, con Esc o con el fondo) olvidamos el libro
  dialogoDetalle.addEventListener("close", function () {
    idDetalle = null;
  });
}
