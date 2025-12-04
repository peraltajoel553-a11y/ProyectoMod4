const { src, dest, series } = require('gulp');
const cleanCSS = require('gulp-clean-css');
const rename = require('gulp-rename');

// Minificar CSS y copiar a carpeta 'distri'
function css() {
  return src('css/*.css')
    .pipe(cleanCSS())
    .pipe(rename({ suffix: '.min' }))
    .pipe(dest('distri/css'));
}

// Copiar HTML y JS a distri
function copyHtml() {
  return src(['*.html']).pipe(dest('distri/'));
}

function copyJs() {
  return src('js/*.js').pipe(dest('distri/js'));
}

exports.build = series(css, copyHtml, copyJs);
