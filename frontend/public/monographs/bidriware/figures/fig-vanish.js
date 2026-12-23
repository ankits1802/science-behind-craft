BP.figure('fig-vanish', function (fig, kit) {
  'use strict';
  var range = fig.querySelector('input[type="range"]');
  var panel = fig.querySelector('.vn-ctl');
  var art = fig.querySelector('.vn-l svg');
  var find = fig.querySelector('[data-a="find"]');
  var play = fig.querySelector('[data-a="play"]');
  var stops = Array.prototype.slice.call(fig.querySelectorAll('[data-stop]'));
  var SAID = [
    'Bare metal: smooth and greyish white.',
    'The passing black is on, and the lines show where they are cut.',
    'The silver is in, bright on the passing black.',
    'Filed level. Silver and alloy are both pale, and the drawing is nearly lost.',
    'Out of the bath: the alloy is black and the drawing stands out.'
  ];
  var t = 3.5;
  var last = -1;
  var frame = 0;
  function hold(value) { return Math.max(0, Math.min(1, value)); }
  function box(name, x, y, w, h) {
    var rect = fig.querySelector('[data-clip="' + name + '"]');
    rect.setAttribute('x', x); rect.setAttribute('y', y); rect.setAttribute('width', w); rect.setAttribute('height', h);
  }
  function draw(value, quiet) {
    t = value;
    var a = hold(t * 2), b = hold(t * 2 - 1), c = hold(t - 1), d = hold(t - 2), e = hold(t - 3);
    box('2', 0, 0, 320 * a, 320);
    box('2b', 320 - 320 * b, 0, 320 * b, 320);
    box('3', 320 - 320 * c, 0, 320 * c, 320);
    box('4', 0, 0, 320 * d, 320);
    box('5', 0, 320 - 320 * e, 320, 320 * e);
    var x = t < 0.5 ? 320 * a : t < 1 ? 320 - 320 * b : t < 2 ? 320 - 320 * c : 320 * d;
    var whole = Math.abs(t - Math.round(t)) < 0.005;
    var up = fig.querySelector('[data-edge="v"]'), flat = fig.querySelector('[data-edge="h"]');
    up.classList.toggle('off', whole || t > 3);
    up.setAttribute('transform', 'translate(' + x.toFixed(1) + ' 0)');
    flat.classList.toggle('off', whole || t < 3);
    flat.setAttribute('transform', 'translate(0 ' + (160 - 320 * e).toFixed(1) + ')');
    range.value = Math.round(t * 100);
    var near = Math.round(t);
    stops.forEach(function (one, index) { one.classList.toggle('on', whole && index === near); });
    if (whole && near !== last) { last = near; if (!quiet) kit.say(SAID[near]); }
    if (!whole) last = -1;
    range.setAttribute('aria-valuetext', whole ? SAID[near] : 'between step ' + (Math.floor(t) + 1) + ' and step ' + (Math.floor(t) + 2));
  }
  function stop() { cancelAnimationFrame(frame); frame = 0; play.textContent = 'Run the whole work'; }
  function go(target, pace) {
    stop();
    if (kit.reduced()) { draw(target); return; }
    var from = t, start = 0, span = Math.max(300, Math.abs(target - from) * pace);
    function tick(now) {
      if (!start) start = now;
      var part = Math.min(1, (now - start) / span);
      draw(from + (target - from) * part);
      if (part < 1) frame = requestAnimationFrame(tick); else stop();
    }
    frame = requestAnimationFrame(tick);
  }
  range.addEventListener('input', function () { stop(); draw(Number(range.value) / 100); });
  stops.forEach(function (one, index) {
    var button = one.querySelector('button');
    button.disabled = false;
    button.addEventListener('click', function () { go(index, 900); });
  });
  play.addEventListener('click', function () {
    if (frame) { stop(); return; }
    if (kit.reduced()) { draw(4); return; }
    draw(0, true);
    go(4, 2200);
    play.textContent = 'Pause';
  });
  fig.querySelector('[data-a="dip"]').addEventListener('click', function () {
    if (t < 3 || t > 3.99) { stop(); draw(3, true); }
    go(4, 2200);
  });
  find.addEventListener('click', function () {
    var on = find.getAttribute('aria-pressed') !== 'true';
    find.setAttribute('aria-pressed', String(on));
    fig.classList.toggle('found', on);
    if (on) { stop(); draw(3, true); kit.say('The red line runs round every piece of silver on the filed face.'); }
  });
  var held = false;
  function rub(event) {
    var area = art.getBoundingClientRect();
    var part = hold((event.clientX - area.left) / area.width);
    var step = Math.min(2, Math.floor(Math.min(t, 2.999)));
    draw(step + Math.min(0.999, Math.max(0.001, step === 1 ? 1 - part : part)));
  }
  art.addEventListener('pointerdown', function (event) {
    if (t > 3) return;
    held = true; stop(); art.setPointerCapture(event.pointerId); rub(event);
  });
  art.addEventListener('pointermove', function (event) { if (held) rub(event); });
  ['pointerup', 'pointercancel'].forEach(function (name) {
    art.addEventListener(name, function () {
      if (!held) return;
      held = false;
      if (t - Math.floor(t) > 0.9) draw(Math.ceil(t));
    });
  });
  panel.hidden = false;
  draw(3.5, true);
});
