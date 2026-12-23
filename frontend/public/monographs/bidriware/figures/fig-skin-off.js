BP.figure('fig-skin-off', function (fig, kit) {
  'use strict';
  var bar = fig.querySelector('[data-acts]');
  var art = fig.querySelectorAll('.sk svg')[2];
  var first = fig.querySelector('.msk0');
  var mask = fig.querySelector('.msk');
  var line = '';
  var down = false;
  var open = false;
  var strokes = 0;
  function state(name) { fig.classList.toggle('filing', name === 'filing'); }
  function begin() { if (open) return; open = true; line = ''; strokes = 0; first.setAttribute('d', ''); mask.setAttribute('d', ''); state('filing'); }
  function spot(event) {
    var area = art.getBoundingClientRect();
    return ((event.clientX - area.left) * 328 / area.width).toFixed(1) + ' ' + ((event.clientY - area.top) * 84 / area.height).toFixed(1);
  }
  bar.addEventListener('click', function (event) {
    var button = event.target.closest('[data-a]');
    if (!button) return;
    var what = button.getAttribute('data-a');
    if (what === 'raw') { open = false; begin(); kit.say('A rough bar. Rub away the skin where you want the black.'); return; }
    if (what === 'edge') {
      begin();
      var x = 24 + (strokes % 7) * 46;
      strokes += 1;
      line += 'M' + x + ' 14L' + (x + 8) + ' 70';
      mask.setAttribute('d', line);
      kit.say(strokes + (strokes === 1 ? ' stroke' : ' strokes') + ' of the file.');
      return;
    }
    if (!open) { kit.say('Already dipped. File a new bar first.'); return; }
    open = false; state('');
    kit.say(line ? 'Black where you filed, and nowhere else.' : 'Nothing was filed, so nothing turned black.');
  });
  art.addEventListener('pointerdown', function (event) {
    if (!open) return;
    down = true; art.setPointerCapture(event.pointerId);
    var p = spot(event); line += 'M' + p + 'L' + p; mask.setAttribute('d', line);
  });
  art.addEventListener('pointermove', function (event) { if (down) { line += 'L' + spot(event); mask.setAttribute('d', line); } });
  ['pointerup', 'pointercancel'].forEach(function (name) { art.addEventListener(name, function () { down = false; }); });
  bar.hidden = false;
});
