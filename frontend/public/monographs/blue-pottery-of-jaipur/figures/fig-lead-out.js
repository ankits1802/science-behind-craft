BP.figure('fig-lead-out', function (fig, kit) {
  'use strict';
  var test = fig.querySelector('[data-load]');
  var button = fig.querySelector('[data-load-btn]');
  var weights = Array.prototype.slice.call(test.querySelectorAll('.wt'));
  var timers = [];
  var DONE = 'Loaded: the body with lead carries one weight, the lead-free body five, as CGCRI reports it five times stronger.';

  function stop() {
    timers.forEach(window.clearTimeout);
    timers = [];
  }

  function finish() {
    stop();
    test.removeAttribute('data-loading');
    weights.forEach(function (weight) { weight.classList.remove('in'); });
    kit.say(DONE);
  }

  button.addEventListener('click', function () {
    stop();
    if (kit.reduced()) {
      finish();
      return;
    }
    weights.forEach(function (weight) { weight.classList.remove('in'); });
    test.setAttribute('data-loading', '');
    kit.say('Loading the tiles.');
    weights.forEach(function (weight) {
      var step = Number(weight.getAttribute('data-i'));
      timers.push(window.setTimeout(function () { weight.classList.add('in'); }, 200 + step * 500));
    });
    timers.push(window.setTimeout(finish, 200 + weights.length * 500));
  });

  kit.onMotion(function () { if (kit.reduced() && test.hasAttribute('data-loading')) finish(); });
  kit.seen(function (shown) { if (!shown && test.hasAttribute('data-loading')) finish(); });
});
