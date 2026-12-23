BP.figure('fig-aftabi', function (fig, kit) {
  'use strict';
  var box = fig.querySelector('.af-r');
  var range = box && box.querySelector('input');
  var layers = fig.querySelectorAll('.af-i, .af-h');
  var line = fig.querySelector('.af-l');
  if (!range || !line) return;
  range.addEventListener('input', function () {
    var value = Number(range.value);
    Array.prototype.forEach.call(layers, function (one) { one.style.clipPath = 'inset(0 ' + (100 - value) + '% 0 0)'; });
    line.style.insetInlineStart = value + '%';
    line.style.opacity = value > 0 && value < 100 ? '1' : '0';
    range.setAttribute('aria-valuetext', value <= 0 ? 'As made' : value >= 100 ? 'Turned round' : 'Turned over ' + value + ' per cent of its width');
  });
  range.addEventListener('change', function () { kit.say(Number(range.value) > 50 ? 'Turned round, it reads as ordinary inlay: a silver flower on black. The maker did the opposite, and laid silver everywhere but the flower.' : 'As made: the silver is the ground, and the flower is the metal left bare to turn black.'); });
  box.hidden = false;
});
