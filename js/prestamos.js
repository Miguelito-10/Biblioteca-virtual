// ============================================================
// prestamos.js  -  INTEGRANTE 4
// Prestar y devolver libros, y mostrar la tabla "Mis préstamos".
//
// Usa cosas de otros archivos:
//   datos.js -> obtenerPrestamos(), guardarPrestamos(), estaPrestado(),
//               buscarLibroPorId(), mostrarMensaje(), MAX_PRESTAMOS,
//               DIAS_PRESTAMO, escaparHTML()
//   historial.js -> registrarDevolucion()
//   main.js  -> actualizarTodo()
// ============================================================

// ------------------------------------------------------------
// Funciones de ayuda para las fechas
// ------------------------------------------------------------

// Convierte la fecha guardada en un objeto Date.
// Los préstamos antiguos se guardaban como "29/11/2026";
// los nuevos se guardan en formato ISO ("2026-11-29T15:30:00.000Z").
function leerFecha(texto) {
  if (texto.includes("/")) {
    const partes = texto.split("/"); // [día, mes, año]
    return new Date(Number(partes[2]), Number(partes[1]) - 1, Number(partes[0]));
  }
  return new Date(texto);
}

// Devuelve una fecha nueva con "dias" días más
function sumarDias(fecha, dias) {
  const nueva = new Date(fecha);
  nueva.setDate(nueva.getDate() + dias);
  return nueva;
}

// Cuántos días faltan desde hoy hasta la fecha límite (negativo = ya pasó)
function diasRestantes(fechaLimite) {
  const hoy = new Date();
  hoy.setHours(0, 0, 0, 0); // ignoramos la hora, solo cuenta el día

  const limite = new Date(fechaLimite);
  limite.setHours(0, 0, 0, 0);

  const MS_POR_DIA = 1000 * 60 * 60 * 24;
  return Math.round((limite - hoy) / MS_POR_DIA);
}

// Muestra una fecha como "29/11/2026"
function formatearFecha(fecha) {
  return fecha.toLocaleDateString("es-CO");
}

// Devuelve el HTML de la etiqueta de estado según los días que faltan
function etiquetaEstado(dias) {
  if (dias < 0) {
    const atraso = -dias;
    return '<span class="estado estado-vencido">Vencido hace ' + atraso + (atraso === 1 ? " día" : " días") + "</span>";
  }
  if (dias === 0) {
    return '<span class="estado estado-aviso">Vence hoy</span>';
  }
  if (dias <= 2) {
    return '<span class="estado estado-aviso">' + (dias === 1 ? "Falta 1 día" : "Faltan " + dias + " días") + "</span>";
  }
  return '<span class="estado estado-ok">Faltan ' + dias + " días</span>";
}

// ------------------------------------------------------------
// Prestar y devolver
// ------------------------------------------------------------

// Presta un libro (se llama al hacer clic en el botón "Prestar")
function prestarLibro(idLibro) {
  const prestamos = obtenerPrestamos();

  // Regla 1: el libro no puede estar ya prestado
  if (estaPrestado(idLibro)) {
    mostrarMensaje("Ese libro ya está prestado.", "warning");
    return;
  }

  // Regla 2: no se pueden tener más de MAX_PRESTAMOS libros
  if (prestamos.length >= MAX_PRESTAMOS) {
    mostrarMensaje("Solo puedes tener " + MAX_PRESTAMOS + " libros prestados. Devuelve uno primero.", "danger");
    return;
  }

  // Guardamos el préstamo con la fecha de hoy (en formato ISO, fácil de leer luego)
  const libro = buscarLibroPorId(idLibro);
  const hoy = new Date();

  prestamos.push({
    idLibro: idLibro,
    fecha: hoy.toISOString()
  });
  guardarPrestamos(prestamos);

  const limite = sumarDias(hoy, DIAS_PRESTAMO);
  mostrarMensaje('Prestaste "' + libro.titulo + '". Devuélvelo antes del ' + formatearFecha(limite) + ".", "success");
  actualizarTodo();
}

// Devuelve un libro (se llama al hacer clic en el botón "Devolver")
function devolverLibro(idLibro) {
  const prestamos = obtenerPrestamos();

  // Antes de borrarlo, lo anotamos en el historial (historial.js)
  const prestamo = prestamos.find(function (p) {
    return p.idLibro === idLibro;
  });
  if (prestamo) {
    registrarDevolucion(prestamo);
  }

  // Nos quedamos con todos los préstamos MENOS el del libro devuelto
  const nuevaLista = prestamos.filter(function (prestamo) {
    return prestamo.idLibro !== idLibro;
  });
  guardarPrestamos(nuevaLista);

  const libro = buscarLibroPorId(idLibro);
  if (libro) {
    mostrarMensaje('Devolviste "' + libro.titulo + '".', "success");
  }
  actualizarTodo();
}

// ------------------------------------------------------------
// Tabla "Mis préstamos"
// ------------------------------------------------------------
function mostrarPrestamos() {
  const prestamos = obtenerPrestamos();
  const cuerpo = document.getElementById("cuerpoPrestamos");
  const tabla = document.getElementById("tablaPrestamos");
  const sinPrestamos = document.getElementById("sinPrestamos");

  // El numerito amarillo del menú
  document.getElementById("contadorPrestamos").textContent = prestamos.length;

  cuerpo.innerHTML = "";

  // Si no hay préstamos, mostramos el texto y escondemos la tabla
  if (prestamos.length === 0) {
    sinPrestamos.classList.remove("oculto");
    tabla.classList.add("oculto");
    return;
  }

  sinPrestamos.classList.add("oculto");
  tabla.classList.remove("oculto");

  // Una fila por cada préstamo
  prestamos.forEach(function (prestamo) {
    const libro = buscarLibroPorId(prestamo.idLibro);

    // Si el libro ya no existe en datos.js, saltamos esa fila (así la página no se rompe)
    if (!libro) {
      return;
    }

    const fechaPrestamo = leerFecha(prestamo.fecha);
    const fechaLimite = sumarDias(fechaPrestamo, DIAS_PRESTAMO);
    const dias = diasRestantes(fechaLimite);

    cuerpo.innerHTML +=
      '<tr class="' + (dias < 0 ? "fila-vencida" : "") + '">' +
        "<td>" + escaparHTML(libro.titulo) + "</td>" +
        "<td>" + escaparHTML(libro.autor) + "</td>" +
        "<td>" + formatearFecha(fechaPrestamo) + "</td>" +
        "<td>" + formatearFecha(fechaLimite) + "</td>" +
        "<td>" + etiquetaEstado(dias) + "</td>" +
        '<td><button type="button" class="boton boton-chico boton-peligro btn-devolver" data-id="' + libro.id + '">Devolver</button></td>' +
      "</tr>";
  });

  // Les ponemos el clic a los botones "Devolver"
  const botones = document.querySelectorAll(".btn-devolver");

  botones.forEach(function (boton) {
    boton.addEventListener("click", function () {
      devolverLibro(Number(boton.dataset.id));
    });
  });
}
