BP.figure('fig-five-yellow', function (fig, kit) {
  'use strict';
  var route = fig.querySelector('[data-route]');
  var pad = fig.querySelector('[data-pad]');
  var controls = fig.querySelector('[data-fy-ctl]');
  var play = fig.querySelector('[data-play]');
  var status = fig.querySelector('[data-fig-status]');
  if (!route || !pad || !controls || !play || typeof route.getTotalLength !== 'function') return;
  var label = play.querySelector('[data-label]');
  var END_X = 84;
  var END_Y = 172;
  var LAP = 12000;
  var total = route.getTotalLength();
  var frame = null;
  var begun = 0;
  var done = 1;
  var playing = false;
  var paused = false;
  var inView = false;

  function place(share) {
    var point = route.getPointAtLength(total * share);
    pad.setAttribute('transform', 'translate(' + (point.x - END_X).toFixed(2) + ' ' + (point.y - END_Y).toFixed(2) + ')');
  }

  function rest() {
    done = 1;
    place(1);
  }

  function tick(now) {
    if (!begun) begun = now - done * LAP;
    done = ((now - begun) % LAP) / LAP;
    place(done);
    frame = window.requestAnimationFrame(tick);
  }

  function setPlaying(on) {
    playing = on;
    play.setAttribute('aria-pressed', String(on));
    label.textContent = on ? 'Pause' : 'Play';
    if (status) status.setAttribute('aria-live', on ? 'off' : 'polite');
    if (frame !== null) window.cancelAnimationFrame(frame);
    frame = null;
    if (on) {
      begun = 0;
      frame = window.requestAnimationFrame(tick);
    }
  }

  function start() {
    if (kit.reduced() || paused || !inView || playing) return;
    if (done >= 1) done = 0;
    setPlaying(true);
  }

  controls.hidden = false;
  rest();

  play.addEventListener('click', function () {
    if (kit.reduced()) {
      rest();
      kit.say('The pad has crossed the whole cloth, row by row; its path is the dotted line.');
      return;
    }
    if (playing) {
      paused = true;
      setPlaying(false);
      kit.say('Paused: the pad stops where it is on its path.');
    } else {
      paused = false;
      setPlaying(true);
      kit.say('Rubbing the yellow on, row by row.');
    }
  });

  kit.seen(function (visible) {
    inView = visible;
    if (visible) start();
    else if (playing) setPlaying(false);
  });

  kit.onMotion(function () {
    if (kit.reduced()) {
      if (playing) setPlaying(false);
      rest();
    } else start();
  });
});
