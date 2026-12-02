BP.figure('fig-road', function (fig, kit) {
  'use strict';
  var body = fig.querySelector('[data-road]');
  var keys = Array.prototype.slice.call(fig.querySelectorAll('[data-leg-key]'));
  var items = Array.prototype.slice.call(fig.querySelectorAll('[data-leg-item]'));
  var play = fig.querySelector('[data-road-play]');
  var label = play.querySelector('[data-label]');
  var status = fig.querySelector('[data-fig-status]');
  var STEP = 3600;
  var current = 0;
  var timer = null;
  var playing = false;
  var inView = false;
  var paused = false;

  function nameOf(n) { return keys[n - 1].getAttribute('data-name'); }

  function show(n, announce) {
    current = n;
    body.setAttribute('data-leg', String(n));
    keys.forEach(function (key, at) { key.setAttribute('aria-pressed', String(at + 1 === n)); });
    items.forEach(function (item, at) { item.classList.toggle('is-on', at + 1 === n); });
    if (announce) kit.say('Leg ' + n + ' of ' + keys.length + ': ' + nameOf(n) + '.');
  }

  function next() { show(current >= keys.length ? 1 : current + 1, true); }

  function stopTimer() {
    if (timer !== null) window.clearInterval(timer);
    timer = null;
  }

  function setPlaying(on) {
    playing = on;
    play.setAttribute('aria-pressed', String(on));
    label.textContent = on ? 'Pause' : 'Play';
    if (status) status.setAttribute('aria-live', on ? 'off' : 'polite');
    stopTimer();
    if (on) timer = window.setInterval(next, STEP);
  }

  function start() {
    if (kit.reduced() || paused || !inView || playing) return;
    if (!current) show(1, true);
    setPlaying(true);
  }

  play.addEventListener('click', function () {
    if (kit.reduced()) {
      next();
      return;
    }
    if (playing) {
      paused = true;
      setPlaying(false);
      kit.say('Paused on leg ' + current + ': ' + nameOf(current) + '.');
    } else {
      paused = false;
      if (!current) show(1, false);
      setPlaying(true);
      kit.say('Playing from leg ' + current + ': ' + nameOf(current) + '.');
    }
  });

  function focusKey(at) {
    keys.forEach(function (key, index) { key.tabIndex = index === at ? 0 : -1; });
    keys[at].focus();
  }

  keys.forEach(function (key, at) {
    key.tabIndex = at === 0 ? 0 : -1;
    key.addEventListener('click', function () {
      show(at + 1, true);
      if (playing) setPlaying(true);
    });
    key.addEventListener('keydown', function (event) {
      var last = keys.length - 1;
      var to = { ArrowRight: at === last ? 0 : at + 1, ArrowDown: at === last ? 0 : at + 1, ArrowLeft: at === 0 ? last : at - 1, ArrowUp: at === 0 ? last : at - 1, Home: 0, End: last }[event.key];
      if (to === undefined) return;
      event.preventDefault();
      focusKey(to);
    });
  });

  kit.seen(function (visible) {
    inView = visible;
    if (visible) start();
    else if (playing) setPlaying(false);
  });

  kit.onMotion(function () {
    if (kit.reduced() && playing) setPlaying(false);
    else start();
  });
});
