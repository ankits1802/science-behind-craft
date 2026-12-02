BP.figure('fig-wheel-circle', function (fig, kit) {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg';
  var CX = 150;
  var CY = 150;
  var TURN = 2000;
  var svg = fig.querySelector('.fig-body svg');
  var plate = svg.querySelector('[data-plate]');
  var bandsLayer = svg.querySelector('[data-bands]');
  var brush = svg.querySelector('[data-brush]');
  var hold = fig.querySelector('[data-hold]');
  var clear = fig.querySelector('[data-clear]');
  var radii = Array.prototype.slice.call(fig.querySelectorAll('button[data-r]'));
  var fires = Array.prototype.slice.call(fig.querySelectorAll('button[data-fired]'));
  var where = { 100: 'near the rim', 76: 'in the middle', 44: 'near the centre' };
  var radius = 76;
  var rotation = 0;
  var painted = {};
  var holding = false;
  var frame = null;
  var last = 0;
  var lastCell = null;

  function cells(r) {
    if (!painted[r]) {
      painted[r] = [];
      for (var i = 0; i < 360; i += 1) painted[r].push(false);
    }
    return painted[r];
  }

  function fill(r) { cells(r).forEach(function (cell, i, list) { list[i] = true; }); }

  function point(r, degrees) {
    var a = degrees * Math.PI / 180;
    return (CX + r * Math.cos(a)).toFixed(2) + ' ' + (CY + r * Math.sin(a)).toFixed(2);
  }

  function arc(r, from, length) {
    if (length >= 360) {
      return 'M' + point(r, 0) + ' A' + r + ' ' + r + ' 0 1 1 ' + point(r, 180) + ' A' + r + ' ' + r + ' 0 1 1 ' + point(r, 360);
    }
    return 'M' + point(r, from) + ' A' + r + ' ' + r + ' 0 ' + (length > 180 ? 1 : 0) + ' 1 ' + point(r, from + length);
  }

  function runs(list) {
    var count = list.filter(Boolean).length;
    if (count === 0) return [];
    if (count === 360) return [[0, 360]];
    var start = list.indexOf(false);
    var found = [];
    var open = null;
    for (var k = 1; k <= 360; k += 1) {
      var i = (start + k) % 360;
      if (list[i] && open === null) open = i;
      if (!list[i] && open !== null) {
        found.push([open, (i - open + 360) % 360]);
        open = null;
      }
    }
    return found;
  }

  function draw() {
    while (bandsLayer.firstChild) bandsLayer.removeChild(bandsLayer.firstChild);
    Object.keys(painted).forEach(function (key) {
      var r = Number(key);
      runs(painted[r]).forEach(function (run) {
        var path = document.createElementNS(NS, 'path');
        path.setAttribute('class', 'band');
        path.setAttribute('d', arc(r, run[0], run[1]));
        bandsLayer.appendChild(path);
      });
    });
  }

  function turn() { plate.setAttribute('transform', 'rotate(' + rotation.toFixed(2) + ' ' + CX + ' ' + CY + ')'); }

  function under() { return ((Math.round(-rotation) % 360) + 360) % 360; }

  function paintTo(cell) {
    var list = cells(radius);
    if (lastCell === null) { list[cell] = true; lastCell = cell; return; }
    var step = lastCell;
    var guard = 0;
    while (step !== cell && guard < 360) {
      step = (step + 359) % 360;
      list[step] = true;
      guard += 1;
    }
    lastCell = cell;
  }

  function share() { return cells(radius).filter(Boolean).length; }

  function report() {
    var count = share();
    if (count === 360) kit.say('The ring ' + where[radius] + ' is closed: the brush stayed still and the wheel drew it.');
    else if (count === 0) kit.say('Nothing painted yet. Hold to paint while the wheel turns.');
    else kit.say(Math.round(count / 3.6) + ' per cent of the ring ' + where[radius] + ' painted. Hold again to close it.');
  }

  function loop(now) {
    if (!holding) { frame = null; return; }
    var dt = last ? Math.min(now - last, 64) : 16;
    last = now;
    rotation += 360 * dt / TURN;
    turn();
    paintTo(under());
    draw();
    frame = window.requestAnimationFrame(loop);
  }

  function start() {
    if (holding || kit.reduced()) return;
    holding = true;
    hold.setAttribute('aria-pressed', 'true');
    lastCell = null;
    last = 0;
    paintTo(under());
    frame = window.requestAnimationFrame(loop);
  }

  function stop() {
    if (!holding) return;
    holding = false;
    hold.setAttribute('aria-pressed', 'false');
    if (frame) window.cancelAnimationFrame(frame);
    frame = null;
    draw();
    report();
  }

  hold.addEventListener('pointerdown', function (event) {
    if (event.button !== undefined && event.button !== 0) return;
    var captured = false;
    if (hold.setPointerCapture && event.pointerId !== undefined) {
      try { hold.setPointerCapture(event.pointerId); captured = true; } catch (error) { captured = false; }
    }
    if (!captured) hold.addEventListener('pointerleave', stop, { once: true });
    start();
  });
  hold.addEventListener('pointerup', stop);
  hold.addEventListener('pointercancel', stop);
  hold.addEventListener('lostpointercapture', stop);
  hold.addEventListener('contextmenu', function (event) { event.preventDefault(); });
  hold.addEventListener('blur', stop);
  hold.addEventListener('keydown', function (event) {
    if (event.key !== ' ' && event.key !== 'Enter') return;
    event.preventDefault();
    if (!event.repeat) start();
  });
  hold.addEventListener('keyup', function (event) {
    if (event.key !== ' ' && event.key !== 'Enter') return;
    event.preventDefault();
    if (kit.reduced()) {
      fill(radius);
      draw();
      report();
      return;
    }
    stop();
  });
  hold.addEventListener('click', function (event) {
    if (!kit.reduced() || event.detail === 0) return;
    fill(radius);
    draw();
    report();
  });

  clear.addEventListener('click', function () {
    stop();
    painted = {};
    draw();
    kit.say('Cleared. Hold to paint a ring while the wheel turns.');
  });

  radii.forEach(function (button) {
    button.addEventListener('click', function () {
      stop();
      radius = Number(button.getAttribute('data-r'));
      brush.setAttribute('transform', 'translate(' + (radius - 72) + ' 0)');
      radii.forEach(function (each) { each.setAttribute('aria-pressed', String(each === button)); });
      kit.say('The brush now touches the plate ' + where[radius] + '.');
    });
  });

  fires.forEach(function (button) {
    button.addEventListener('click', function () {
      var fired = button.getAttribute('data-fired');
      svg.setAttribute('data-fired', fired);
      fires.forEach(function (each) { each.setAttribute('aria-pressed', String(each === button)); });
      kit.say(fired === 'yes' ? 'Fired: the cobalt oxide is a deep blue.' : 'Unfired: the paste is drawn hatched, because the sources give no colour for it.');
    });
  });

  fill(76);
  draw();
});
