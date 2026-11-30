// ============================================================
// historial.js
// Guarda cada devolución y muestra la tabla "Historial".
// Se guarda también el título y el autor, para que el historial
// siga teniendo sentido aunque el libro se elimine después.
//
// Usa cosas de otros archivos:
//   datos.js     -> obtenerHistorial(), guardarHistorial(), buscarLibroPorId(),
//                   escaparHTML(), mostrarMensaje(), DIAS_PRESTAMO
//   prestamos.js -> leerFecha(), sumarDias(), diasRestantes(), formatearFecha()
//   main.js      -> actualizarTodo()
// ============================================================

// Anota una devolución (la llama devolverLibro() en prestamos.js)
function registrarDevolucion(prestamo) {
  const libro = buscarLibroPorId(prestamo.idLibro);
  if (!libro) {
    return;
  }

  const fechaPrestamo = leerFecha(prestamo.fecha);
  const fechaLimite = sumarDias(fechaPrestamo, DIAS_PRESTAMO);

  const historial = obtenerHistorial();
  historial.push({
    idLibro: libro.id,
    titulo: libro.titulo,
    autor: libro.autor,
    fechaPrestamo: fechaPrestamo.toISOString(),
    fechaDevolucion: new Date().toISOString(),
    aTiempo: diasRestantes(fechaLimite) >= 0 // si hoy no pasó la fecha límite
  });
  guardarHistorial(historial);
}

// Dibuja la tabla del historial (lo más reciente primero)
function mostrarHistorial() {
  const historial = obtenerHistorial();
  const tabla = document.getElementById("tablaHistorial");
  const cuerpo = document.getElementById("cuerpoHistorial");
  const sinHistorial = document.getElementById("sinHistorial");
  const botonBorrar = document.getElementById("btnBorrarHistorial");

  if (historial.length === 0) {
    sinHistorial.classList.remove("oculto");
    tabla.classList.add("oculto");
    botonBorrar.classList.add("oculto");
    cuerpo.innerHTML = "";
    return;
  }

  sinHistorial.classList.add("oculto");
  tabla.classList.remove("oculto");
  botonBorrar.classList.remove("oculto");

  let html = "";

  // slice() copia la lista y reverse() la da vuelta: el último devuelto va arriba
  historial.slice().reverse().forEach(function (registro) {
    const resultado = registro.aTiempo
      ? '<span class="estado estado-ok">A tiempo</span>'
      : '<span class="estado estado-vencido">Con retraso</span>';

    html +=
      "<tr>" +
        "<td>" + escaparHTML(registro.titulo) + "</td>" +
        "<td>" + escaparHTML(registro.autor) + "</td>" +
        "<td>" + formatearFecha(new Date(registro.fechaPrestamo)) + "</td>" +
        "<td>" + formatearFecha(new Date(registro.fechaDevolucion)) + "</td>" +
        "<td>" + resultado + "</td>" +
      "</tr>";
  });

  cuerpo.innerHTML = html;
}

// Conecta el botón "Borrar historial" (se llama una sola vez desde main.js)
function iniciarHistorial() {
  document.getElementById("btnBorrarHistorial").addEventListener("click", function () {
    if (!confirm("¿Seguro que quieres borrar todo el historial?")) {
      return;
    }
    guardarHistorial([]);
    mostrarMensaje("Borraste el historial.", "warning");
    actualizarTodo();
  });
}
