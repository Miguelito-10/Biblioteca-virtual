// ============================================================
// tema.js
// Modo claro / modo oscuro. La elección se guarda en localStorage
// para que se recuerde al volver a abrir la página.
//
// Los colores están en styles.css como variables CSS (--fondo, --texto...).
// Aquí solo ponemos o quitamos la clase "oscuro" en la etiqueta <html>.
// ============================================================

const CLAVE_TEMA = "tema";

// Pone el tema indicado ("claro" u "oscuro") y cambia el icono del botón
function aplicarTema(tema) {
  const raiz = document.documentElement; // la etiqueta <html>
  const boton = document.getElementById("btnTema");
  const esOscuro = tema === "oscuro";

  raiz.classList.toggle("oscuro", esOscuro);

  boton.textContent = esOscuro ? "☀️" : "🌙";
  boton.title = esOscuro ? "Cambiar a modo claro" : "Cambiar a modo oscuro";
  boton.setAttribute("aria-label", boton.title);
}

// Lee el tema guardado y conecta el botón (se llama una vez desde main.js)
function iniciarTema() {
  let tema = localStorage.getItem(CLAVE_TEMA);

  // Si nunca eligió, usamos la preferencia de su sistema operativo
  if (tema === null) {
    const prefiereOscuro = window.matchMedia("(prefers-color-scheme: dark)").matches;
    tema = prefiereOscuro ? "oscuro" : "claro";
  }

  aplicarTema(tema);

  // Activamos la animación de colores DESPUÉS de poner el tema inicial,
  // así al abrir la página no se ve un "parpadeo" de claro a oscuro
  setTimeout(function () {
    document.documentElement.classList.add("tema-listo");
  }, 50);

  document.getElementById("btnTema").addEventListener("click", function () {
    tema = tema === "oscuro" ? "claro" : "oscuro";
    localStorage.setItem(CLAVE_TEMA, tema);
    aplicarTema(tema);
  });
}
