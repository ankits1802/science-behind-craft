BP.figure('fig-answer', function (fig, kit) {
  'use strict';
  var wrap = fig.querySelector('.an-slide');
  var range = fig.querySelector('.an-range');
  var root = fig.querySelector('#fig-answer-root');
  if (!wrap || !range || !root) return;
  var dug = Array.prototype.slice.call(fig.querySelectorAll('.an-m0'));
  var set = Array.prototype.slice.call(fig.querySelectorAll('.an-m1'));
  var A = { x: 164, y: 128, r: 0, s: 0.333 };
  var B = { x: 170, y: 410, r: 90, s: 0.323 };
  var last = '';

  function mix(a, b, t) { return a + (b - a) * t; }

  function words(t) {
    if (t <= 0.02) return 'As dug: the root as photographed, its parts numbered as on the head.';
    if (t >= 0.98) return 'On the head: the root mass stands up as hair, the swollen rhizome is the face, the cut end the neck.';
    return 'Turning: ' + Math.round(t * 90) + ' degrees of a quarter turn.';
  }

  function draw(t) {
    var x = mix(A.x, B.x, t);
    var y = mix(A.y, B.y, t);
    var r = mix(A.r, B.r, t);
    var s = mix(A.s, B.s, t);
    root.setAttribute('transform', 'translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ') rotate(' + r.toFixed(1) + ') scale(' + s.toFixed(3) + ') translate(-480 -360)');
    root.style.opacity = String(mix(1, 0.72, t).toFixed(2));
    dug.forEach(function (g) { g.style.opacity = t > 0.05 ? '0' : '1'; });
    set.forEach(function (g) { g.style.opacity = t > 0.05 && t < 0.98 ? '0.35' : '1'; });
    var label = t <= 0.02 ? 'As dug' : t >= 0.98 ? 'On the head' : Math.round(t * 100) + ' per cent of the way';
    range.setAttribute('aria-valuetext', label);
    return words(t);
  }

  range.addEventListener('input', function () {
    var said = draw(Number(range.value) / 100);
    var key = said.slice(0, 8);
    if (key !== last) { last = key; kit.say(said); }
  });

  draw(0);
  wrap.hidden = false;
});
