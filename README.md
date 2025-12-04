# Proyecto Bootstrap - Modal (ejemplo)

Contenido:
- index.html: página principal con modal.
- js/main.js: script que registra eventos del modal y deshabilita/habilita el botón activador.
- scss/styles.scss: variables (amarillo, rojo, verde) y un mixin con márgenes/padding/colores.
- css/styles.css: archivo CSS compilado (ejemplo).
- less/styles.less: archivo Less de ejemplo.
- package.json: scripts npm (incluye "scss": "node-sass -o css/ scss/").
- gulpfile.js: tareas para minificar y generar la carpeta 'distri'.
- distri/: carpeta de salida para producción (vacía; gulp la llenará cuando se ejecute).

Instrucciones rápidas:
1. Instala dependencias: `npm install`
2. Compilar SCSS: `npm run scss`
3. Compilar LESS: `npm run less`
4. Construir distribución (gulp): `npm run build` (requiere gulp instalado localmente)
