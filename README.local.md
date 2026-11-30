# Biblioteca Virtual

Biblioteca sencilla hecha con HTML, Bootstrap, CSS y JavaScript.
Se puede ver el catálogo, buscar libros, filtrar por categoría y prestar/devolver libros.
Los préstamos se guardan en el navegador (`localStorage`), no hace falta servidor.

## Cómo probarla

Abrir `index.html` en el navegador (o con la extensión Live Server de VS Code).

## Estructura

```
index.html
styles.css
js/
  datos.js      -> libros, categorías y guardado en localStorage   (Integrante 1)
  catalogo.js   -> dibuja las tarjetas y el menú de categorías     (Integrante 2)
  buscador.js   -> búsqueda por texto y filtro por categoría       (Integrante 3)
  prestamos.js  -> prestar, devolver y tabla "Mis préstamos"       (Integrante 4)
  tema.js       -> modo claro / modo oscuro (se guarda en localStorage)
  main.js       -> arranca todo (va siempre al final)
```

Cada archivo tiene arriba un comentario que dice qué hace y de qué otros archivos depende.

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

## Ya implementado

- Fecha de devolución (`DIAS_PRESTAMO` en `datos.js`) y aviso de préstamos vencidos.
- Ordenar el catálogo por título, autor o año.
- Modo oscuro con variables CSS.

## Ideas para mejorar (si sobra tiempo)

- Agregar más libros en `datos.js`.
- Cambiar el límite `MAX_PRESTAMOS`.
- Un formulario para agregar libros nuevos.
