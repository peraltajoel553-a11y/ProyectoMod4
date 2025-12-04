// main.js - maneja eventos del modal usando jQuery y la API de Bootstrap 5
$(function(){
  var modalEl = document.getElementById('exampleModal');
  var bsModal = new bootstrap.Modal(modalEl);
  var $btn = $('#openModalBtn');

  // Abrir modal cuando se presiona el botón
  $btn.on('click', function(){
    bsModal.show();
  });

  // Registrar eventos del modal: show.bs.modal, shown.bs.modal, hide.bs.modal, hidden.bs.modal
  $(modalEl).on('show.bs.modal', function () {
    console.log('Modal: comienza a abrirse (show.bs.modal)');
    // deshabilitar botón y cambiar color (usar clases bootstrap)
    $btn.prop('disabled', true).removeClass('btn-warning').addClass('btn-secondary');
  });

  $(modalEl).on('shown.bs.modal', function () {
    console.log('Modal: terminó de abrirse (shown.bs.modal)');
  });

  $(modalEl).on('hide.bs.modal', function () {
    console.log('Modal: comienza a ocultarse (hide.bs.modal)');
  });

  $(modalEl).on('hidden.bs.modal', function () {
    console.log('Modal: terminó de ocultarse (hidden.bs.modal)');
    // volver a activar botón y restaurar color original
    $btn.prop('disabled', false).removeClass('btn-secondary').addClass('btn-warning');
  });
});
