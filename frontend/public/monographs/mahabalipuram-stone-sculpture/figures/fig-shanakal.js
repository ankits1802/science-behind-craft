BP.figure('fig-shanakal', function (fig, kit) {
  'use strict';
  function all(selector) { return Array.prototype.slice.call(fig.querySelectorAll(selector)); }
  var act = fig.querySelector('.sk-act');
  var body = fig.querySelector('.sk-live .sk-body');
  var patch = fig.querySelector('.sk-patch');
  var shine = fig.querySelector('.sk-shine');
  var rows = all('.sk-four li');
  var pits = [0, 0.9, 0.2, 1, 0.45, 0.1, 0.8, 0.3, 0.95, 0.15, 0.6];
  var rubs = 12;
  function paint() {
    var deep = 34 * Math.pow(0.745, rubs);
    var line = 'M0 74';
    for (var at = 0; at <= 41; at += 1) line += 'L' + at * 8 + ' ' + (66 + pits[(at * 3) % 11] * deep).toFixed(1);
    body.setAttribute('d', line + 'L328 130H0Z');
    var stage = rubs < 2 ? 0 : rubs < 5 ? 1 : rubs < 11 ? 2 : 3;
    patch.style.fill = 'var(--dye-mss-' + ['rough', 'rough', 'worked', 'polished'][stage] + ')';
    shine.style.display = stage === 3 ? 'inline' : 'none';
    rows.forEach(function (row) { row.classList.toggle('on', Number(row.getAttribute('data-k')) === stage); });
    return stage;
  }
  act.hidden = false;
  fig.querySelector('.sk-rub').addEventListener('click', function () {
    rubs = Math.min(12, rubs + 1);
    var stage = paint();
    kit.say(rubs === 12 ? 'Twelve rubs: smooth and dark. Rubbing more changes nothing here.' : 'Rub ' + rubs + ': ' + ['still all pits.', 'the tips are going.', 'evening out, still pale.', 'nearly there.'][stage]);
  });
  fig.querySelector('.sk-new').addEventListener('click', function () {
    rubs = 0;
    paint();
    kit.say('Rough stone, straight from the point. Rub.');
  });
});
