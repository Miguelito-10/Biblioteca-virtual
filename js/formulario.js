// ============================================================
// formulario.js
// Formulario para agregar libros nuevos al catálogo.
// La validación se hace con JavaScript (el form tiene "novalidate")
// para poder mostrar nuestros propios mensajes de error.
//
// Usa cosas de otros archivos:
//   datos.js    -> libros, categorias, agregarLibro(), mostrarMensaje()
//   buscador.js -> limpiarTexto(), textoBusqueda, categoriaActiva
//   paginacion.js -> irALibro()
//   catalogo.js -> mostrarCategorias()
//   main.js     -> actualizarTodo()
// ============================================================

const formLibro = document.getElementById("formLibro");

// Los campos del formulario, para no repetir getElementById
const campos = {
  titulo:    document.getElementById("campoTitulo"),
  autor:     document.getElementById("campoAutor"),
  categoria: document.getElementById("campoCategoria"),
  anio:      document.getElementById("campoAnio"),
  paginas:   document.getElementById("campoPaginas"),
  sinopsis:  document.getElementById("campoSinopsis")
};

// Rellena las sugerencias del campo Categoría con las que ya existen.
// Se usa un <datalist>: sugiere las existentes pero deja escribir una nueva.
function llenarOpcionesCategorias() {
  const opciones = document.getElementById("opcionesCategorias");
  opciones.innerHTML = "";

  categorias.forEach(function (nombre) {
    const opcion = document.createElement("option");
    opcion.value = nombre;
    opciones.appendChild(opcion);
  });
}

// Lee lo que la persona escribió (sin espacios sobrantes)
function leerFormulario() {
  return {
    titulo:    campos.titulo.value.trim(),
    autor:     campos.autor.value.trim(),
    categoria: campos.categoria.value.trim(),
    anio:      campos.anio.value.trim(),
    paginas:   campos.paginas.value.trim(),
    sinopsis:  campos.sinopsis.value.trim()
  };
}

// Revisa los datos y devuelve un objeto con los errores encontrados.
// Si el objeto queda vacío, todo está bien.
function validarLibro(datos) {
  const errores = {};
  const anioActual = new Date().getFullYear();

  if (datos.titulo.length < 2) {
    errores.titulo = "Escribe el título (mínimo 2 caracteres).";
  }

  if (datos.autor.length < 3) {
    errores.autor = "Escribe el nombre del autor (mínimo 3 caracteres).";
  }

  if (datos.categoria === "") {
    errores.categoria = "Elige o escribe una categoría.";
  }

  const anio = Number(datos.anio);
  if (datos.anio === "") {
    errores.anio = "Escribe el año de publicación.";
  } else if (!Number.isInteger(anio) || anio < 1000 || anio > anioActual) {
    errores.anio = "El año debe estar entre 1000 y " + anioActual + ".";
  }

  // Las páginas son opcionales, pero si se escriben deben ser un número válido
  if (datos.paginas !== "") {
    const paginas = Number(datos.paginas);
    if (!Number.isInteger(paginas) || paginas < 1 || paginas > 10000) {
      errores.paginas = "Escribe un número de páginas entre 1 y 10000.";
    }
  }

  // No dejamos repetir el mismo título del mismo autor
  const repetido = libros.some(function (libro) {
    return limpiarTexto(libro.titulo) === limpiarTexto(datos.titulo) &&
           limpiarTexto(libro.autor) === limpiarTexto(datos.autor);
  });
  if (!errores.titulo && repetido) {
    errores.titulo = "Ese libro ya está en el catálogo.";
  }

  return errores;
}

// Pinta (o borra) el mensaje de error debajo de cada campo
function mostrarErrores(errores) {
  Object.keys(campos).forEach(function (nombre) {
    const campo = campos[nombre];
    const textoError = document.getElementById("error-" + nombre);

    if (errores[nombre]) {
      campo.classList.add("campo-invalido");
      campo.setAttribute("aria-invalid", "true");
      textoError.textContent = errores[nombre];
    } else {
      campo.classList.remove("campo-invalido");
      campo.removeAttribute("aria-invalid");
      textoError.textContent = "";
    }
  });
}

// Si la categoría escrita ya existe (aunque cambie mayúsculas o tildes),
// usamos el nombre que ya existe para no crear "novela" y "Novela"
function normalizarCategoria(texto) {
  const existente = categorias.find(function (nombre) {
    return limpiarTexto(nombre) === limpiarTexto(texto);
  });

  if (existente) {
    return existente;
  }
  // Nueva categoría: primera letra en mayúscula
  return texto.charAt(0).toUpperCase() + texto.slice(1);
}

// Conecta el formulario (se llama una sola vez desde main.js)
function iniciarFormulario() {
  llenarOpcionesCategorias();

  formLibro.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const datos = leerFormulario();
    const errores = validarLibro(datos);
    mostrarErrores(errores);

    // Si hay errores, ponemos el cursor en el primer campo con problema
    const nombresConError = Object.keys(errores);
    if (nombresConError.length > 0) {
      campos[nombresConError[0]].focus();
      return;
    }

    const libro = agregarLibro({
      titulo: datos.titulo,
      autor: datos.autor,
      categoria: normalizarCategoria(datos.categoria),
      anio: Number(datos.anio),
      paginas: datos.paginas === "" ? null : Number(datos.paginas),
      sinopsis: datos.sinopsis
    });

    formLibro.reset();

    // Quitamos búsqueda y filtro para que el libro nuevo se vea seguro,
    // y vamos a la página del catálogo donde quedó
    textoBusqueda = "";
    document.getElementById("inputBuscar").value = "";
    categoriaActiva = "Todas";
    irALibro(libro.id); // paginacion.js

    mostrarCategorias();
    llenarOpcionesCategorias();
    actualizarTodo();

    mostrarMensaje('Agregaste "' + libro.titulo + '" al catálogo.', "success");
    document.getElementById("catalogo").scrollIntoView();
  });

  // Al pulsar "Limpiar" también borramos los errores
  formLibro.addEventListener("reset", function () {
    mostrarErrores({});
  });

  // Cuando la persona corrige un campo, quitamos su error
  Object.keys(campos).forEach(function (nombre) {
    campos[nombre].addEventListener("input", function () {
      campos[nombre].classList.remove("campo-invalido");
      campos[nombre].removeAttribute("aria-invalid");
      document.getElementById("error-" + nombre).textContent = "";
    });
  });
}
