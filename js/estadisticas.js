// ============================================================
// estadisticas.js
// Números resumen y dos gráficos de barras hechos solo con HTML y CSS:
// cada barra es un <div> cuyo ancho (width) es un porcentaje.
//
// Usa cosas de otros archivos:
//   datos.js -> libros, categorias, obtenerPrestamos(), obtenerHistorial(),
//               obtenerFavoritos(), buscarLibroPorId(), escaparHTML()
// ============================================================

// Crea una "tarjeta de número" (por ejemplo: 12 · Libros en el catálogo)
function tarjetaNumero(valor, texto) {
  return (
    '<div class="tarjeta numero">' +
      '<span class="numero-valor">' + valor + "</span>" +
      '<span class="numero-texto">' + texto + "</span>" +
    "</div>"
  );
}

// Dibuja un gráfico de barras horizontales.
// datos: [{ nombre: "Novela", valor: 3 }, ...]   unidad: "libro" / "préstamo"
function graficoBarras(datos, unidad) {
  // La barra más larga ocupa el 100%; las demás, en proporción
  let maximo = 0;
  datos.forEach(function (dato) {
    if (dato.valor > maximo) {
      maximo = dato.valor;
    }
  });

  let html = '<ul class="barras">';

  datos.forEach(function (dato) {
    const porcentaje = maximo === 0 ? 0 : (dato.valor / maximo) * 100;
    const texto = dato.valor + " " + unidad + (dato.valor === 1 ? "" : "s");
    const nombre = escaparHTML(dato.nombre);

    html +=
      '<li class="fila-barra" title="' + nombre + ": " + texto + '">' +
        '<span class="barra-nombre">' + nombre + "</span>" +
        '<span class="barra-pista"><span class="barra-relleno" style="width: ' + porcentaje + '%"></span></span>' +
        '<span class="barra-valor">' + dato.valor + "</span>" +
      "</li>";
  });

  html += "</ul>";
  return html;
}

// Dibuja toda la sección (la llama actualizarTodo en main.js)
function mostrarEstadisticas() {
  const prestamos = obtenerPrestamos();
  const historial = obtenerHistorial();

  // --- Números resumen ---
  const totalPrestamos = prestamos.length + historial.length;

  const aTiempo = historial.filter(function (registro) {
    return registro.aTiempo;
  }).length;
  const porcentajeATiempo = historial.length === 0
    ? "—"
    : Math.round((aTiempo / historial.length) * 100) + "%";

  document.getElementById("numerosEstadisticas").innerHTML =
    tarjetaNumero(libros.length, "Libros en el catálogo") +
    tarjetaNumero(libros.length - prestamos.length, "Disponibles ahora") +
    tarjetaNumero(totalPrestamos, "Préstamos realizados") +
    tarjetaNumero(porcentajeATiempo, "Devueltos a tiempo");

  // --- Gráfico 1: libros por categoría (de mayor a menor) ---
  const porCategoria = categorias.map(function (nombre) {
    return {
      nombre: nombre,
      valor: libros.filter(function (libro) { return libro.categoria === nombre; }).length
    };
  });
  porCategoria.sort(function (a, b) { return b.valor - a.valor; });

  document.getElementById("graficoCategorias").innerHTML = graficoBarras(porCategoria, "libro");

  // --- Gráfico 2: los 5 libros más prestados ---
  // Contamos cuántas veces aparece cada libro en el historial y en los préstamos actuales.
  // Usamos un objeto como "tabla de conteo": { idLibro: { nombre, valor } }
  const conteo = {};

  function contar(idLibro, titulo) {
    if (!conteo[idLibro]) {
      conteo[idLibro] = { nombre: titulo, valor: 0 };
    }
    conteo[idLibro].valor++;
  }

  historial.forEach(function (registro) {
    contar(registro.idLibro, registro.titulo);
  });
  prestamos.forEach(function (prestamo) {
    const libro = buscarLibroPorId(prestamo.idLibro);
    if (libro) {
      contar(libro.id, libro.titulo);
    }
  });

  // Object.values pasa el objeto a lista para poder ordenarla
  const masPrestados = Object.values(conteo)
    .sort(function (a, b) { return b.valor - a.valor; })
    .slice(0, 5);

  document.getElementById("graficoPrestados").innerHTML = masPrestados.length === 0
    ? '<p class="texto-suave">Todavía no hay préstamos. Presta un libro para ver este gráfico.</p>'
    : graficoBarras(masPrestados, "préstamo");
}
