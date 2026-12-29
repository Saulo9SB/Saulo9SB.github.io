# ContaLab MX

Curso web gratuito de contabilidad e impuestos en México, de cero a avanzado: https://saulo9sb.github.io/Contabilidad/

12 capítulos, 62 lecciones, 9 juegos, 10 calculadoras, glosario con tooltips, libro de cuentas, calendario fiscal, notas y examen. Sin dependencias ni servidor: los datos del usuario se quedan en su navegador.

- `js/core.js`: cifras vigentes en `CL.D` (tarifas, UMA, salario mínimo) y ayudantes.
- `js/content/`: lecciones (`c1` a `c4`) y glosario.
- `js/juegos.js`, `js/calculadoras.js`, `js/app.js`.
- Pruebas: `node tests/check.mjs`. Local: `python -m http.server 8000`.

Contenido revisado el 29 de diciembre de 2026. Pendientes por actualizar cuando se publiquen: Resolución Miscelánea Fiscal 2027, UMA 2027 y subsidio para el empleo 2027.
