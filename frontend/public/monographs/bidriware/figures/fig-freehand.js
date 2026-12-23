BP.figure('fig-freehand', function (fig, kit) {
  'use strict';
  var bar = fig.querySelector('[data-acts]');
  var pad = fig.querySelector('svg');
  var guide = fig.querySelector('.fh-g');
  var mine = fig.querySelector('.fh-y');
  var points = [];
  var down = false;
  var trying = false;
  var length = guide.getTotalLength();
  var path = [];
  for (var i = 0; i <= 200; i += 1) path.push(guide.getPointAtLength(length * i / 200));
  function spot(event) {
    var area = pad.getBoundingClientRect();
    return { x: (event.clientX - area.left) * 320 / area.width, y: (event.clientY - area.top) * 220 / area.height };
  }
  function ink() { mine.setAttribute('d', points.map(function (p) { return (p.m ? 'M' : 'L') + p.x.toFixed(1) + ' ' + p.y.toFixed(1); }).join('')); }
  function judge() {
    if (points.length < 12) return;
    var far = path.reduce(function (sum, q) {
      return sum + Math.min.apply(null, points.map(function (p) { return Math.hypot(p.x - q.x, p.y - q.y); }));
    }, 0) / path.length;
    var widths = far / 2;
    kit.say('On average your line lies ' + (widths < 1 ? 'less than one line’s width' : widths.toFixed(0) + ' line’s widths') + ' from the faint one. The maker has no faint one.');
  }
  bar.addEventListener('click', function (event) {
    var button = event.target.closest('[data-a]');
    if (!button) return;
    trying = button.getAttribute('data-a') === 'try';
    points = []; ink();
    fig.classList.toggle('trying', trying);
    kit.say(trying ? 'Follow the faint vine with a finger or the mouse.' : 'The steady line.');
  });
  pad.addEventListener('pointerdown', function (event) {
    if (!trying) return;
    down = true; pad.setPointerCapture(event.pointerId);
    var p = spot(event); p.m = true; points.push(p); ink();
  });
  pad.addEventListener('pointermove', function (event) { if (down) { points.push(spot(event)); ink(); } });
  ['pointerup', 'pointercancel'].forEach(function (name) { pad.addEventListener(name, function () { if (down) { down = false; judge(); } }); });
  bar.hidden = false;
});
