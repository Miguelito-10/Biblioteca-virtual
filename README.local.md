# Biblioteca Virtual

Biblioteca hecha **solo con HTML, CSS y JavaScript**, sin frameworks ni librerías.
Se puede ver el catálogo, buscar libros, filtrar por categoría, prestar/devolver libros,
guardar favoritos, ver el historial y las estadísticas, y agregar libros nuevos.
Todo se guarda en el navegador (`localStorage`), no hace falta servidor.

## Cómo probarla

Abrir `index.html` en el navegador (o con la extensión Live Server de VS Code).

## Funciones

- **Catálogo** con tarjetas, paginación (6 libros por página) y orden por título, autor o año.
- **Buscador** por título o autor (no importan mayúsculas ni tildes) y **filtro por categoría**.
- **Préstamos** con fecha de devolución (`DIAS_PRESTAMO` en `datos.js`), límite de
  `MAX_PRESTAMOS` libros y aviso de préstamos vencidos.
- **Historial** de devoluciones, indicando si se devolvieron a tiempo o con retraso.
- **Favoritos** con ♥ y su propia sección.
- **Ventana de detalle** (`<dialog>`) con sinopsis, páginas y acciones.
- **Estadísticas**: números resumen y gráficos de barras hechos con HTML + CSS.
- **Formulario** para agregar libros (con validación propia) y opción de eliminarlos.
- **Modo claro / oscuro** (tema verde con botones grises) usando variables CSS.
- **Diseño adaptable**: en celular aparece el menú ☰ y todo pasa a una columna.

## Estructura

```
index.html
styles.css        -> todo el diseño (variables de color al inicio)
js/
  datos.js        -> libros, categorías y guardado en localStorage     (Integrante 1)
  catalogo.js     -> dibuja las tarjetas y el menú de categorías       (Integrante 2)
  buscador.js     -> búsqueda, filtro por categoría y orden            (Integrante 3)
  prestamos.js    -> prestar, devolver y tabla "Mis préstamos"         (Integrante 4)
  paginacion.js   -> divide el catálogo en páginas
  historial.js    -> guarda las devoluciones y muestra el historial
  favoritos.js    -> marcar libros con ♥ y sección "Mis favoritos"
  estadisticas.js -> números resumen y gráficos de barras
  detalle.js      -> ventana <dialog> con el detalle de cada libro
  formulario.js   -> formulario para agregar libros (con validación)
  tema.js         -> modo claro / modo oscuro
  main.js         -> arranca todo (va siempre al final)
```

Cada archivo tiene arriba un comentario que dice qué hace y de qué otros archivos depende.
El orden de los `<script>` en `index.html` importa: `datos.js` primero y `main.js` al final.

## Cómo trabajar sin pisarnos en Git

Cada integrante trabaja **solo en su archivo** y sube en su propia rama:

```
git pull
git checkout -b integrante-1-datos      (cambia el nombre según tu parte)
# ... editas tu archivo ...
git add js/datos.js
git commit -m "Agrego los libros y funciones de localStorage"
git push origin integrante-1-datos
```

Luego se abre un Pull Request en GitHub y el grupo lo une a `main`.

## Ideas para mejorar (si sobra tiempo)

- Agregar más libros en `datos.js`.
- Portadas reales con imágenes en una carpeta `img/`.
- Inicio de sesión simulado (varios usuarios, cada uno con sus préstamos).
