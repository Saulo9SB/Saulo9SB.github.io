# BioAtlas · Curso de Bioquímica desde Cero

Libro interactivo en español para quien empieza sin saber química. Va del átomo a los medicamentos, los plaguicidas y los productos de limpieza.

**Sitio:** https://saulo9sb.github.io/Bioquimica/

Usa el mismo motor que [CiberAtlas](https://saulo9sb.github.io/Sistemas/): sin dependencias, sin instalación y con progreso guardado en el navegador.

## Estructura

```
index.html             Página única
css/styles.css         Estilos (tema claro y oscuro, móvil)
js/core.js             Ayudantes de contenido, figuras y moléculas en 2D
js/app.js              Enrutador, buscador, exámenes, tarjetas y progreso
js/content/c0*.js      Los 15 capítulos
js/content/glosario.js, hitos.js, recursos.js, moleculas.js
js/labs/*.js           12 laboratorios
tests/check.mjs        Pruebas de contenido, enlaces y cálculos
```

## Agregar una lección

En el archivo del capítulo, añade `L(id, nivel, título, enPalabrasSimples, html, ideasClave, [pregunta, opciones, explicación])`. La opción correcta se escribe **primero**; el sitio la cambia de lugar.

Antes de publicar, desde esta carpeta:

```
node tests/check.mjs
```

Si cambias archivos, sube el número de `CACHE` en `sw.js`.

## Aviso

Material educativo. No sustituye a un profesional de la salud, la etiqueta de un producto ni la norma vigente.
