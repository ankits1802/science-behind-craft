BP.figure('fig-flower-apart', function (fig, kit) {
  'use strict';
  var holder = fig.querySelector('.fa-range');
  var range = holder && holder.querySelector('input');
  if (!range) return;
  var parts = Array.prototype.slice.call(fig.querySelectorAll('.pz')).map(function (g) {
    return { g: g, x: parseFloat(g.getAttribute('data-ox')), y: parseFloat(g.getAttribute('data-oy')) };
  });
  var reach = 0.85;

  function set(value) {
    var f = reach * (1 - value / 100);
    parts.forEach(function (part) {
      part.g.setAttribute('transform', 'translate(' + (part.x * f).toFixed(2) + ' ' + (part.y * f).toFixed(2) + ')');
    });
    range.setAttribute('aria-valuetext', value >= 100 ? 'every piece in its groove' : (value <= 0 ? 'every piece lifted out' : value + ' per cent of the way back'));
  }

  range.addEventListener('input', function () { set(parseFloat(range.value)); });
  range.addEventListener('change', function () {
    var value = parseFloat(range.value);
    if (value >= 100) kit.say('Every piece is back in its groove: the flower is whole.');
    else if (value <= 0) kit.say('Every piece is lifted out, and the ten grooves stand empty.');
    else kit.say('The pieces are ' + value + ' per cent of the way back into their grooves.');
  });

  set(parseFloat(range.value));
  holder.hidden = false;
});
