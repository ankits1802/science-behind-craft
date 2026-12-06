BP.figure('fig-inside-cut', function (fig, kit) {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg';
  var stage = fig.querySelector('.ct-faces');
  var box = fig.querySelector('.ct-angle');
  var input = fig.querySelector('#fig-inside-cut-a');
  var out = fig.querySelector('#fig-inside-cut-o');
  var live = fig.querySelector('#fig-inside-cut-live');
  var plane = fig.querySelector('#fig-inside-cut-plane');
  var head = fig.querySelector('#fig-inside-cut-lt');
  var sub = fig.querySelector('#fig-inside-cut-ls');
  var rods = fig.querySelectorAll('#fig-inside-cut-r0 ellipse');
  var mark = fig.querySelector('#fig-inside-cut-m2');
  if (!stage || !box || !input || !live || !plane || !rods.length) return;
  var list = Array.prototype.map.call(rods, function (e) {
    return { x: +e.getAttribute('cx'), y: +e.getAttribute('cy'), r: +e.getAttribute('rx') };
  });
  var TOP = 126, MID = 47, H = 66, X0 = 190, W = 128;
  function f(n) { return Math.round(n * 100) / 100; }
  function face(deg) {
    var c = Math.cos(deg * Math.PI / 180);
    var k = 1 / c;
    while (live.firstChild) live.removeChild(live.firstChild);
    list.forEach(function (rod) {
      var cy = MID + (rod.y - MID) * k + (TOP - 14);
      var ry = rod.r * k;
      if (cy + ry < TOP || cy - ry > TOP + H || rod.x + rod.r < X0 || rod.x - rod.r > X0 + W) return;
      var e = document.createElementNS(NS, 'ellipse');
      e.setAttribute('class', 'm-bdl');
      e.setAttribute('cx', f(rod.x));
      e.setAttribute('cy', f(cy));
      e.setAttribute('rx', f(rod.r));
      e.setAttribute('ry', f(ry));
      live.appendChild(e);
    });
    var t = Math.tan(deg * Math.PI / 180);
    var cx = 78, cyy = 198, half = 66, a, b;
    if (t <= 1) { a = [12, cyy + half * t]; b = [144, cyy - half * t]; }
    else { a = [cx - half / t, 264]; b = [cx + half / t, 132]; }
    plane.setAttribute('d', 'M' + f(a[0]) + ' ' + f(a[1]) + 'L' + f(b[0]) + ' ' + f(b[1]) + 'L' + f(b[0] + 30) + ' ' + f(b[1] - 18) + 'L' + f(a[0] + 30) + ' ' + f(a[1] - 18) + 'Z');
    var times = (Math.round(k * 10) / 10).toFixed(1);
    if (head) head.textContent = 'Your cut: ' + deg + '°';
    if (sub) sub.textContent = deg === 0 ? 'round dots' : deg >= 85 ? 'streaks' : 'dashes ' + times + ' × as long';
    if (out) out.textContent = deg + '°';
    if (mark) mark.style.display = deg >= 55 && deg <= 65 ? '' : 'none';
    return times;
  }
  function words(deg, times) {
    if (deg === 0) return 'Cut at 0 degrees, straight across: each bundle shows as a round dot, as on the necklace.';
    if (deg >= 85) return 'Cut at ' + deg + ' degrees, nearly along: each dot runs out into a streak.';
    return 'Cut at ' + deg + ' degrees: each dot draws out into a dash ' + times + ' times as long as it is wide.';
  }
  box.hidden = false;
  input.addEventListener('input', function () { face(+input.value); });
  input.addEventListener('change', function () { var d = +input.value; kit.say(words(d, face(d))); });
  face(+input.value);
});
