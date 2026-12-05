BP.figure('fig-grain-turn', function (fig, kit) {
  'use strict';
  var ctl = fig.querySelector('.gt-ctl');
  var range = fig.querySelector('.gt-range');
  if (!ctl || !range) return;
  var bar = fig.querySelector('.gt-keys');
  var buttons = bar ? Array.prototype.slice.call(bar.querySelectorAll('button')) : [];
  var patterns = ['#fig-grain-turn-bp', '#fig-grain-turn-bpf', '#fig-grain-turn-ip'].map(function (sel) { return fig.querySelector(sel); });
  var name = fig.querySelector('[data-gt="name"]');
  var needle = fig.querySelector('[data-gt="needle"]');
  var ring = Array.prototype.slice.call(fig.querySelectorAll('[data-gt="ring-b"] circle'));
  var lens = fig.querySelector('[data-gt="lens"]');
  var cracks = [fig.querySelector('[data-gt="crack"]'), fig.querySelector('[data-gt="crack-h"]')];
  var read = fig.querySelector('[data-gt="read"]');
  var lensRead = fig.querySelector('[data-gt="lens-read"]');
  var col = fig.querySelector('[data-gt="col"]');
  var counts = { half: fig.querySelector('[data-n="half"]'), fifth: fig.querySelector('[data-n="fifth"]'), ring: fig.querySelector('[data-n="ring"]') };
  var bounds = [0.125, 0.15, 0.2, 0.25, 0.33, 0.4, 0.5, 0.7, 0.85];
  var hub = { x: 44, y: 156, r: 112 };
  var lower = { dx: 338, dy: 300, s: 2.36, rows: 204 };
  var lensAt = { x: 164, y: 72, s: 9 };
  var marks = [{ a: 0, label: 'Grain along the handle', col: 'along' }, { a: 5.71, label: 'Grain sloping 1 in 10', col: '1 in 10' }, { a: 11.31, label: 'Grain sloping 1 in 5', col: '1 in 5' }, { a: 90, label: 'Grain across the handle', col: 'across' }];

  var bridges = Array.prototype.slice.call(fig.querySelectorAll('.gt-turn .br')).map(function (path) {
    var n = (path.getAttribute('d').match(/-?[\d.]+/g) || []).map(parseFloat);
    return { path: path, ax: parseFloat(path.getAttribute('data-ax')), x1: n[0], y1: n[1], x2: n[2], y2: n[3], w: Math.sqrt(Math.pow(n[2] - n[0], 2) + Math.pow(n[3] - n[1], 2)) / lower.s };
  });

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

  function pct(s) { return Math.round(s * 100); }

  function markOf(a) {
    for (var i = 0; i < marks.length; i += 1) if (Math.abs(marks[i].a - a) < 0.01) return marks[i];
    var deg = Math.round(a);
    return { a: a, label: 'Grain at ' + deg + '° to the handle', col: 'at ' + deg + '°' };
  }

  function trace(x, y) { return { x: (x + lower.dx) / lower.s, y: (y - lower.rows - 96) / lower.s }; }

  function crackPath(b) {
    var p = trace(b.x1, b.y1);
    var q = trace(b.x2, b.y2);
    var dx = q.x - p.x;
    var dy = q.y - p.y;
    var len = Math.sqrt(dx * dx + dy * dy) || 1;
    var ux = dx / len;
    var uy = dy / len;
    var pts = [];
    for (var k = 0; k <= 6; k += 1) {
      var t = -0.55 + (len + 1.1) * k / 6;
      var o = (k === 0 || k === 6) ? 0 : (k % 2 ? 0.22 : -0.22);
      pts.push((p.x + ux * t - uy * o).toFixed(2) + ' ' + (p.y + uy * t + ux * o).toFixed(2));
    }
    return 'M' + pts.join('L');
  }

  function show(a) {
    var grain = -a;
    var mark = markOf(a);
    var half = 0;
    var fifth = 0;
    var worst = null;
    bridges.forEach(function (b) {
      var s = strength(folded(b.ax, grain));
      if (s >= 0.5) half += 1;
      if (s <= 0.2) fifth += 1;
      b.path.setAttribute('class', 'br q' + step(s));
      if (!worst || s * b.w < worst.s * worst.b.w) worst = { b: b, s: s };
    });
    patterns.forEach(function (pattern) {
      if (pattern) pattern.setAttribute('patternTransform', 'rotate(' + grain.toFixed(2) + ' 213 -2)');
    });
    var cx = (worst.b.x1 + worst.b.x2) / 2;
    var cy = (worst.b.y1 + worst.b.y2) / 2;
    ring.forEach(function (circle) { circle.setAttribute('cx', cx.toFixed(1)); circle.setAttribute('cy', cy.toFixed(1)); });
    var c = trace(cx, cy);
    if (lens) lens.setAttribute('transform', 'translate(' + lensAt.x + ' ' + lensAt.y + ') scale(' + lensAt.s + ') translate(' + (-c.x).toFixed(2) + ' ' + (-c.y).toFixed(2) + ')');
    var d = crackPath(worst.b);
    cracks.forEach(function (path) { if (path) path.setAttribute('d', d); });
    var along = strength(a);
    if (name) name.textContent = mark.label;
    if (col) col.textContent = 'Below, ' + mark.col;
    if (counts.half) counts.half.textContent = String(half);
    if (counts.fifth) counts.fifth.textContent = String(fifth);
    if (counts.ring) counts.ring.textContent = pct(worst.s) + '%';
    if (read) read.textContent = mark.label + ': a bridge that runs along the handle keeps ' + pct(along) + '% of its strength along the grain.';
    if (lensRead) lensRead.textContent = 'This bridge keeps about ' + pct(worst.s) + '% of the strength along the grain, its fibres at ' + Math.round(folded(worst.b.ax, grain)) + '° to its length: drawn broken.';
    if (needle) {
      var turn = a * Math.PI / 180;
      needle.setAttribute('d', 'M' + hub.x + ' ' + hub.y + 'L' + (hub.x + hub.r * Math.cos(turn)).toFixed(2) + ' ' + (hub.y - hub.r * Math.sin(turn)).toFixed(2));
    }
    range.setAttribute('aria-valuetext', Math.round(a) + ' degrees: a bridge along the handle keeps ' + pct(along) + ' per cent');
    buttons.forEach(function (button) { button.setAttribute('aria-pressed', String(Math.abs(parseFloat(button.getAttribute('data-a')) - a) < 0.01)); });
    return mark.label + '. Below, ' + half + ' bridges keep half their strength or more and ' + fifth + ' a fifth or less; the ringed bridge keeps about ' + pct(worst.s) + ' per cent.';
  }

  function focusable(target) {
    buttons.forEach(function (button) { button.tabIndex = button === target ? 0 : -1; });
  }

  range.addEventListener('input', function () { show(parseFloat(range.value)); });
  range.addEventListener('change', function () { kit.say(show(parseFloat(range.value))); });

  buttons.forEach(function (button) {
    button.addEventListener('click', function () {
      var a = parseFloat(button.getAttribute('data-a'));
      range.value = String(Math.round(a));
      focusable(button);
      kit.say(show(a));
    });
  });

  if (bar) {
    bar.addEventListener('keydown', function (event) {
      var at = buttons.indexOf(document.activeElement);
      if (at < 0) return;
      var to = at;
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') to = (at + 1) % buttons.length;
      else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') to = (at - 1 + buttons.length) % buttons.length;
      else if (event.key === 'Home') to = 0;
      else if (event.key === 'End') to = buttons.length - 1;
      else return;
      event.preventDefault();
      focusable(buttons[to]);
      buttons[to].focus();
    });
  }

  var pressed = buttons.filter(function (button) { return button.getAttribute('aria-pressed') === 'true'; })[0] || buttons[0];
  if (pressed) focusable(pressed);
  show(90);
  ctl.hidden = false;
});
