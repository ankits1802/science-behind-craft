BP.figure('fig-dough-not-clay', function (fig, kit) {
  'use strict';
  var stage = fig.querySelector('[data-kiln]');
  var controls = fig.querySelector('.dnc-controls');
  var play = fig.querySelector('[data-play]');
  var status = fig.querySelector('[data-fig-status]');
  var SAID = {
    painted: 'Painted: the cobalt black and the copper ground brownish-black on the white body.',
    fired: 'Fired once: the cobalt deep blue, the copper ground turquoise, the flower still white.'
  };
  var playing = false;
  var paused = false;
  var inView = false;
  var timer = 0;

  function show(phase) { stage.setAttribute('data-phase', phase); }

  function cycle() {
    if (!playing) return;
    show('painted');
    timer = window.setTimeout(function () {
      if (!playing) return;
      window.requestAnimationFrame(function () {
        show('fired');
        timer = window.setTimeout(cycle, 4200);
      });
    }, 1600);
  }

  function label() {
    if (kit.reduced()) play.textContent = stage.getAttribute('data-phase') === 'fired' ? 'Show it painted' : 'Show it fired';
    else play.textContent = playing ? 'Pause' : 'Play';
    play.setAttribute('aria-pressed', String(playing));
    status.setAttribute('aria-live', playing ? 'off' : 'polite');
  }

  function start() {
    if (playing || kit.reduced()) return;
    playing = true;
    label();
    cycle();
  }

  function stop(say) {
    window.clearTimeout(timer);
    var was = playing;
    playing = false;
    show('fired');
    label();
    if (say && was) kit.say(SAID.fired);
  }

  controls.hidden = false;
  label();

  play.addEventListener('click', function () {
    if (kit.reduced()) {
      var next = stage.getAttribute('data-phase') === 'fired' ? 'painted' : 'fired';
      show(next);
      label();
      kit.say(SAID[next]);
      return;
    }
    if (playing) {
      paused = true;
      stop(true);
    } else {
      paused = false;
      start();
    }
  });

  kit.seen(function (on) {
    inView = on;
    if (on && !paused) start();
    if (!on) stop(false);
  });

  kit.onMotion(function () {
    if (kit.reduced()) { stop(false); label(); }
    else if (inView && !paused) start();
  });
});
