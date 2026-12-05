BP.figure('fig-gr-bridges', function (fig, kit) {
  'use strict';
  var ctl = fig.querySelector('.gr-ctl');
  var buttons = Array.prototype.slice.call(fig.querySelectorAll('.gr-ctl button'));
  var ring = fig.querySelector('[data-bx="ring"]');
  var dots = Array.prototype.slice.call(fig.querySelectorAll('.bx-dots .bd')).map(function (dot, i) {
    return { el: dot, i: i, ax: parseFloat(dot.getAttribute('data-ax')), w: parseFloat(dot.getAttribute('data-w')) };
  });
  if (!ctl || !buttons.length || !dots.length) return;
  var plot = { x0: 46, x1: 314, y0: 242, ys: 216, r: 4 };
  var bounds = [0.125, 0.15, 0.2, 0.25, 0.33, 0.4, 0.5, 0.7, 0.85];

  function strength(theta) {
    var r = theta * Math.PI / 180;
    return 0.1 / (Math.pow(Math.abs(Math.sin(r)), 1.5) + 0.1 * Math.pow(Math.abs(Math.cos(r)), 1.5));
  }
  function folded(axis, grain) {
    var d = Math.abs(axis - grain) % 180;
    return d > 90 ? 180 - d : d;
  }
  function step(s) {
    var k = 0;
    while (k < bounds.length && s >= bounds[k]) k += 1;
    return k + 1;
  }
  function px(t) { return plot.x0 + (plot.x1 - plot.x0) * t / 90; }
  function py(s) { return plot.y0 - s * plot.ys; }
  function normal(t) {
    var a = Math.max(0, t - 0.25);
    var b = Math.min(90, t + 0.25);
    var dx = px(b) - px(a);
    var dy = py(strength(b)) - py(strength(a));
    var len = Math.sqrt(dx * dx + dy * dy);
    var nx = -dy / len;
    var ny = dx / len;
    if (ny > 0) { nx = -nx; ny = -ny; }
    return [nx, ny];
  }

  function place(grain) {
    var items = dots.map(function (d) {
      var t = folded(d.ax, grain);
      var s = strength(t);
      return { d: d, t: t, s: s, x: px(t), y: py(s) };
    }).sort(function (a, b) { return (a.t - b.t) || (a.d.i - b.d.i); });
    var placed = [];
    var gap = 1.55 * plot.r;
    items.forEach(function (it) {
      var n = normal(it.t);
      var x = it.x;
      var y = it.y;
      for (var k = 0; k < 12; k += 1) {
        var m = k === 0 ? 0 : (k === 1 ? 1 : (k === 2 ? -1 : k - 1));
        x = it.x + n[0] * gap * m;
        y = it.y + n[1] * gap * m;
        if (y > plot.y0 - plot.r) continue;
        var hit = placed.some(function (p) { return Math.sqrt(Math.pow(p.x - x, 2) + Math.pow(p.y - y, 2)) < gap; });
        if (!hit) break;
      }
      it.px = x;
      it.py = y;
      placed.push({ x: x, y: y });
    });
    return items;
  }

  function show(button) {
    var grain = parseFloat(button.getAttribute('data-g'));
    var half = 0;
    var fifth = 0;
    var worst = null;
    place(grain).forEach(function (it) {
      it.d.el.setAttribute('cx', it.px.toFixed(1));
      it.d.el.setAttribute('cy', it.py.toFixed(1));
      it.d.el.setAttribute('class', 'bd q' + step(it.s));
      if (it.s >= 0.5) half += 1;
      if (it.s <= 0.2) fifth += 1;
      if (!worst || it.s * it.d.w < worst.s * worst.d.w) worst = it;
    });
    if (ring && worst) {
      ring.setAttribute('cx', worst.px.toFixed(1));
      ring.setAttribute('cy', worst.py.toFixed(1));
    }
    buttons.forEach(function (other) {
      var on = other === button;
      other.setAttribute('aria-pressed', String(on));
      other.tabIndex = on ? 0 : -1;
    });
    return button.textContent + ': ' + half + ' bridges keep half their strength or more and ' + fifth + ' a fifth or less; the ringed one keeps about ' + Math.round(worst.s * 100) + ' per cent.';
  }

  buttons.forEach(function (button, i) {
    button.addEventListener('click', function () { kit.say(show(button)); });
    button.addEventListener('keydown', function (event) {
      var next = null;
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = buttons[(i + 1) % buttons.length];
      else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = buttons[(i + buttons.length - 1) % buttons.length];
      else if (event.key === 'Home') next = buttons[0];
      else if (event.key === 'End') next = buttons[buttons.length - 1];
      if (!next) return;
      event.preventDefault();
      kit.say(show(next));
      next.focus();
    });
  });

  ctl.hidden = false;
});
