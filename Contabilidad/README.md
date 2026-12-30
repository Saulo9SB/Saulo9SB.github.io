# ContaLab MX

Curso web gratuito de contabilidad e impuestos en México, de cero a avanzado: https://saulo9sb.github.io/Contabilidad/

13 capítulos, 77 lecciones, 7 cuadernos con 56 casos resueltos y ejercicios al azar, 3 simulacros, 10 casos por actividad, mapa de cuentas, 5 plantillas de Excel, 10 juegos, 13 calculadoras, glosario, libro de cuentas, checador de práctica, calendario fiscal, notas y examen. Sin dependencias ni servidor: los datos del usuario se quedan en su navegador.

- `js/core.js`: cifras vigentes en `CL.D` (tarifas, UMA, salario mínimo) y ayudantes.
- `js/content/`: lecciones (`c1` a `c4`) y glosario.
- `js/juegos.js`, `js/calculadoras.js`, `js/app.js`.
- Pruebas: `node tests/check.mjs`. Local: `python -m http.server 8000`.

- `js/cuadernos.js` (casos), `js/negocios.js` (actividades, mapa, plantillas) y `js/practica.js` (sus páginas).

Contenido revisado el 30 de diciembre de 2026, con la Miscelánea Fiscal 2027. Pendiente: UMA 2027 (rige desde el 1 de febrero): cambiar `CL.D` y las plantillas.
