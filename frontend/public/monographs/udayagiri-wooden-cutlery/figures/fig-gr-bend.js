BP.figure('fig-gr-bend', function (fig, kit) {
  'use strict';
  var svg = fig.querySelector('.fig-body svg');
  var buttons = Array.prototype.slice.call(fig.querySelectorAll('.seg button'));
  if (!svg || !buttons.length) return;
  var parts = {
    a: { T: 56, full: 3.6, stick: svg.querySelector('[data-stick="a"]'), edge: svg.querySelector('[data-edge="a"]'), grain: svg.querySelector('[data-grain="a"]') },
    c: { T: 182, full: 72, stick: svg.querySelector('[data-stick="c"]'), edge: svg.querySelector('[data-edge="c"]'), grain: svg.querySelector('[data-grain="c"]') }
  };
  function r1(n) { return Math.round(n * 10) / 10; }
  function body(T, c) { return 'M34 ' + T + 'Q164 ' + r1(T + c) + ' 294 ' + T + 'L294 ' + (T + 16) + 'Q164 ' + r1(T + 16 + c) + ' 34 ' + (T + 16) + 'Z'; }
  function along(T, c) { return [4.5, 8, 11.5].map(function (o) { return 'M38 ' + (T + o) + 'Q164 ' + r1(T + o + c) + ' 290 ' + (T + o); }).join(''); }
  function across(T, c) { var d = ''; for (var x = 50; x <= 278; x += 16) { var t = (x - 34) / 260; d += 'M' + x + ' ' + r1(T + 2 * t * (1 - t) * c + 2.5) + 'v11'; } return d; }
  function draw(share) {
    ['a', 'c'].forEach(function (k) {
      var p = parts[k];
      var c = p.full * share;
      var d = body(p.T, c);
      if (p.stick) p.stick.setAttribute('d', d);
      if (p.edge) p.edge.setAttribute('d', d);
      if (p.grain) p.grain.setAttribute('d', k === 'a' ? along(p.T, c) : across(p.T, c));
    });
  }
  var frame = 0;
  function settle(to) {
    if (frame) cancelAnimationFrame(frame);
    if (kit.reduced()) { draw(to); return; }
    var from = to === 1 ? 0 : 1;
    var start = 0;
    function step(now) {
      if (!start) start = now;
      var t = Math.min(1, (now - start) / 600);
      var e = 0.5 - Math.cos(Math.PI * t) / 2;
      draw(from + (to - from) * e);
      if (t < 1) frame = requestAnimationFrame(step); else frame = 0;
    }
    frame = requestAnimationFrame(step);
  }
  function show(load, focus) {
    svg.setAttribute('data-load', String(load));
    buttons.forEach(function (b) {
      var on = Number(b.getAttribute('data-load')) === load;
      b.setAttribute('aria-pressed', String(on));
      b.tabIndex = on ? 0 : -1;
      if (on && focus) b.focus();
    });
    settle(load);
    kit.say(load ? 'Loaded: the stick with the grain along it sags 1 part, the stick with the grain across sags 20 parts.' : 'No load: both sticks lie straight.');
  }
  buttons.forEach(function (b, i) {
    b.addEventListener('click', function () { show(Number(b.getAttribute('data-load')), false); });
    b.addEventListener('keydown', function (e) {
      var next = null;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = buttons[(i + 1) % buttons.length];
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = buttons[(i + buttons.length - 1) % buttons.length];
      else if (e.key === 'Home') next = buttons[0];
      else if (e.key === 'End') next = buttons[buttons.length - 1];
      if (!next) return;
      e.preventDefault();
      show(Number(next.getAttribute('data-load')), true);
    });
  });
});
