BP.figure('fig-motif-sizes', function (fig, kit) {
  'use strict';
  var sheet = fig.querySelector('.ms-sheet');
  var seg = fig.querySelector('.ms-seg');
  var buttons = Array.prototype.slice.call(seg.querySelectorAll('button'));
  buttons.forEach(function (button) {
    button.addEventListener('click', function () {
      var unit = button.getAttribute('data-unit');
      sheet.setAttribute('data-unit', unit);
      buttons.forEach(function (other) { other.setAttribute('aria-pressed', String(other === button)); });
      kit.say(unit === 'cm' ? 'The rulers in centimetres.' : 'The rulers in inches, the unit the sources use.');
    });
  });
  seg.hidden = false;
});
