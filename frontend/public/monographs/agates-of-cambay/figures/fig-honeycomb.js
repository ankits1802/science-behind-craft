BP.figure('fig-honeycomb', function (fig, kit) {
  'use strict';
  var tops = Array.prototype.slice.call(fig.querySelectorAll('.live-top'));
  var cuts = Array.prototype.slice.call(fig.querySelectorAll('.live-cut'));
  var sets = tops.map(function (top) { return Array.prototype.slice.call(top.querySelectorAll('.hole')); });
  var total = sets[0].length, round = 1, sunk = total;
  var keys = {};
  fig.querySelectorAll('[data-act]').forEach(function (key) { keys[key.getAttribute('data-act')] = key; });
  function floor(x, k) { return Math.min(92 * Math.sqrt(Math.max(0, 1 - Math.pow(x / 98, 2))), k * 31); }
  function cavity(k) { var d = 'M-98 0'; for (var x = -98; x <= 98; x += 4) d += 'L' + x + ' ' + floor(x, k).toFixed(1); return d + 'L98 0Z'; }
  function slots(k, open) {
    return [0, -26, 26, -52, 52, -78, 78].slice(0, open).map(function (x) {
      var from = floor(x - 8, k - 1), to = Math.min(floor(x - 8, k), floor(x + 8, k));
      return to - from > 4 ? 'M' + (x - 8) + ' ' + (from - 1).toFixed(1) + 'H' + (x + 8) + 'V' + to.toFixed(1) + 'H' + (x - 8) + 'Z' : '';
    }).join('');
  }
  function draw() {
    var done = round > 3;
    sets.forEach(function (holes) { holes.forEach(function (hole, at) { hole.style.visibility = !done && at < sunk ? 'visible' : 'hidden'; }); });
    cuts.forEach(function (cut) {
      cut.querySelectorAll('.air').forEach(function (old) { old.remove(); });
      var edge = cut.querySelector('.ol');
      [round > 1 ? cavity(Math.min(3, round - 1)) : '', done ? '' : slots(round, Math.ceil(7 * sunk / total))].forEach(function (d) {
        if (!d) return;
        var air = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        air.setAttribute('class', 'air');
        air.setAttribute('d', d);
        cut.insertBefore(air, edge);
      });
    });
    keys.sink.disabled = keys.all.disabled = done || sunk === total;
    keys.clear.disabled = done || sunk < total;
  }
  keys.sink.addEventListener('click', function () { sunk = Math.min(total, sunk + 1); draw(); kit.say(sunk === total ? 'The floor is full. Clear the walls between the holes.' : sunk + ' of ' + total + ' holes.'); });
  keys.all.addEventListener('click', function () { sunk = total; draw(); kit.say('A honeycomb a quarter of an inch deep. Now clear the walls.'); });
  keys.clear.addEventListener('click', function () { round += 1; sunk = 0; draw(); kit.say(round > 3 ? 'A cup, made by a tool that only makes holes. The rest is polishing.' : 'The floor is a quarter of an inch lower. Drill again.'); });
  keys.again.addEventListener('click', function () { round = 1; sunk = 0; draw(); kit.say('A solid cup, shaped outside. Sink the first hole.'); });
  keys.sink.disabled = keys.all.disabled = true;
});
