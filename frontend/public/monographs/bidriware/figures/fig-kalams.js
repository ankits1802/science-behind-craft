BP.figure('fig-kalams', function (fig, kit) {
  'use strict';
  var bar = fig.querySelector('[data-acts]');
  var open = false;
  Array.prototype.slice.call(fig.querySelectorAll('.kl-p')).forEach(function (pad) {
    var art = pad.querySelector('svg');
    var marks = pad.querySelectorAll('.kl-y');
    var line = '';
    var down = false;
    function spot(event) {
      var area = art.getBoundingClientRect();
      return ((event.clientX - area.left) * 240 / area.width).toFixed(1) + ' ' + ((event.clientY - area.top) * 170 / area.height).toFixed(1);
    }
    function ink() { marks[0].setAttribute('d', line); marks[1].setAttribute('d', line); }
    pad.wipe = function () { line = ''; ink(); };
    art.addEventListener('pointerdown', function (event) {
      if (!open) return;
      down = true; art.setPointerCapture(event.pointerId);
      var p = spot(event); line += 'M' + p + 'L' + p; ink();
    });
    art.addEventListener('pointermove', function (event) { if (down) { line += 'L' + spot(event); ink(); } });
    ['pointerup', 'pointercancel'].forEach(function (name) { art.addEventListener(name, function () { down = false; }); });
  });
  bar.addEventListener('click', function (event) {
    var button = event.target.closest('[data-a]');
    if (!button) return;
    open = button.getAttribute('data-a') === 'clear';
    fig.classList.toggle('mine', open);
    Array.prototype.slice.call(fig.querySelectorAll('.kl-p')).forEach(function (pad) { pad.wipe(); });
    kit.say(open ? 'Draw on each pad with a finger or the mouse: hair line, groove, wire.' : 'The same stroke by three tools.');
  });
  bar.hidden = false;
});
