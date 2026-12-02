BP.figure('fig-dough-not-clay', function (fig, kit) {
  'use strict';
  var ATTRS = ['transform', 'opacity', 'stroke-width', 'x1', 'y1', 'x2', 'y2', 'cx', 'cy'];
  var NUMBER = /-?\d+(?:\.\d+)?(?:e-?\d+)?/g;
  var panels = Array.prototype.slice.call(fig.querySelectorAll('.dnc-state'));
  var steps = Array.prototype.slice.call(fig.querySelectorAll('[data-step]'));
  var controls = fig.querySelector('.dnc-controls');
  var play = fig.querySelector('.dnc-play');
  var find = fig.querySelector('.dnc-find');
  var status = fig.querySelector('[data-fig-status]');
  var names = steps.map(function (step) { return step.textContent.replace(/^\s*\d+\s*/, ''); });
  var style = getComputedStyle(document.documentElement);
  function ms(name, fallback) { var value = parseFloat(style.getPropertyValue(name)); return isNaN(value) ? fallback : value; }
  var TWEEN = ms('--dur-oxidise', 1500);
  var HOLD = 2 * ms('--dur-vat', 2600);

  var marks = panels.map(function (panel) {
    var svg = panel.querySelector('svg');
    return Array.prototype.slice.call(svg.querySelectorAll('*')).map(function (node) {
      var rest = {};
      ATTRS.forEach(function (name) { if (node.hasAttribute(name)) rest[name] = node.getAttribute(name); });
      return { node: node, rest: rest };
    });
  });

  var current = panels.reduce(function (found, panel, index) { return panel.hasAttribute('data-current') ? index : found; }, panels.length - 1);
  var frame = 0;
  var timer = 0;
  var playing = false;
  var paused = false;
  var inView = false;

  function blend(from, to, t) {
    var ends = to.match(NUMBER) || [];
    var starts = from.match(NUMBER) || [];
    if (ends.length !== starts.length || from.replace(NUMBER, '#') !== to.replace(NUMBER, '#')) return t < 1 ? from : to;
    var index = 0;
    return to.replace(NUMBER, function () {
      var a = parseFloat(starts[index]);
      var b = parseFloat(ends[index]);
      index += 1;
      return String(Math.round((a + (b - a) * t) * 100) / 100);
    });
  }

  function settle(index) {
    marks[index].forEach(function (mark) {
      Object.keys(mark.rest).forEach(function (name) { mark.node.setAttribute(name, mark.rest[name]); });
    });
  }

  function stopTween() {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    settle(current);
  }

  function ease(t) { return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; }

  function tween(from, to) {
    var moves = [];
    marks[to].forEach(function (mark, at) {
      var was = marks[from][at] ? marks[from][at].rest : {};
      Object.keys(mark.rest).forEach(function (name) {
        if (was[name] !== undefined && was[name] !== mark.rest[name]) moves.push({ node: mark.node, name: name, from: was[name], to: mark.rest[name] });
      });
    });
    var start = 0;
    function step(now) {
      if (!start) start = now;
      var t = Math.min(1, (now - start) / TWEEN);
      var k = ease(t);
      moves.forEach(function (move) { move.node.setAttribute(move.name, blend(move.from, move.to, k)); });
      frame = t < 1 ? requestAnimationFrame(step) : 0;
    }
    step(performance.now());
  }

  function show(index, animate) {
    var from = current;
    stopTween();
    panels.forEach(function (panel, at) {
      if (at === index) panel.setAttribute('data-current', '');
      else panel.removeAttribute('data-current');
    });
    steps.forEach(function (step, at) { step.setAttribute('aria-pressed', String(at === index)); });
    current = index;
    if (animate && from !== index && !kit.reduced()) tween(from, index);
    else settle(index);
  }

  function say(index) { kit.say('Step ' + (index + 1) + ' of ' + panels.length + ': ' + names[index] + '.'); }

  function schedule() {
    clearTimeout(timer);
    if (!playing) return;
    timer = setTimeout(function () {
      if (!playing) return;
      var next = current + 1;
      if (next >= panels.length) show(0, false);
      else show(next, true);
      say(current);
      schedule();
    }, current === panels.length - 1 ? HOLD + TWEEN : HOLD);
  }

  function setPlaying(on) {
    playing = on;
    status.setAttribute('aria-live', on ? 'off' : 'polite');
    if (on) schedule();
    else clearTimeout(timer);
  }

  function shouldPlay() { return inView && !paused && !kit.reduced(); }

  function refresh() {
    play.hidden = kit.reduced();
    if (shouldPlay() && !playing) {
      show(0, false);
      say(0);
      setPlaying(true);
    } else if (!shouldPlay() && playing) {
      setPlaying(false);
    }
  }

  function focusStep(at) {
    steps.forEach(function (step, index) { step.tabIndex = index === at ? 0 : -1; });
    steps[at].focus();
  }

  steps.forEach(function (step, at) {
    step.tabIndex = at === current ? 0 : -1;
    step.addEventListener('click', function () {
      show(at, true);
      steps.forEach(function (each, index) { each.tabIndex = index === at ? 0 : -1; });
      if (playing) { say(at); schedule(); }
      else { status.setAttribute('aria-live', 'polite'); say(at); }
    });
    step.addEventListener('keydown', function (event) {
      var last = steps.length - 1;
      var next = { ArrowRight: at === last ? 0 : at + 1, ArrowDown: at === last ? 0 : at + 1, ArrowLeft: at === 0 ? last : at - 1, ArrowUp: at === 0 ? last : at - 1, Home: 0, End: last }[event.key];
      if (next === undefined) return;
      event.preventDefault();
      focusStep(next);
    });
  });

  play.addEventListener('click', function () {
    paused = !paused;
    play.setAttribute('aria-pressed', String(paused));
    if (paused) {
      setPlaying(false);
      kit.say('Paused on step ' + (current + 1) + ': ' + names[current] + '.');
    } else {
      setPlaying(shouldPlay());
    }
  });

  find.addEventListener('click', function () {
    var on = find.getAttribute('aria-pressed') !== 'true';
    find.setAttribute('aria-pressed', String(on));
    if (on) fig.setAttribute('data-find', '');
    else fig.removeAttribute('data-find');
    status.setAttribute('aria-live', 'polite');
    kit.say(on ? 'The one grain of fuller’s earth, the dough’s only clay, is ringed among the fifty grains.' : 'The ring is off.');
  });

  controls.hidden = false;
  kit.onMotion(function () {
    if (kit.reduced()) stopTween();
    refresh();
  });
  kit.seen(function (visible) {
    inView = visible;
    refresh();
  });
  refresh();
});
