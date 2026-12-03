BP.figure('fig-slow-start', function (fig, kit) {
  'use strict';
  var svg = fig.querySelector('.fig-body svg');
  var button = fig.querySelector('[data-heat]');
  var timer = null;
  var told = 'Heated slowly, the water leaves the pore as vapour. Heated fast, it turns to steam faster than it can escape, pressure builds, and trapped steam shatters the piece.';

  button.addEventListener('click', function () {
    if (timer) clearTimeout(timer);
    svg.classList.remove('is-heating');
    if (kit.reduced()) {
      kit.say(told);
      return;
    }
    svg.getBoundingClientRect();
    svg.classList.add('is-heating');
    timer = setTimeout(function () {
      svg.classList.remove('is-heating');
      timer = null;
      kit.say(told);
    }, 2600);
  });

  kit.onMotion(function () {
    if (kit.reduced()) svg.classList.remove('is-heating');
  });
});
