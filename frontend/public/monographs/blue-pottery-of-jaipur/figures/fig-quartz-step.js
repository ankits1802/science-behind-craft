BP.figure('fig-quartz-step', function (fig, kit) {
  'use strict';
  var svg = fig.querySelector('.fig-body svg');
  var input = fig.querySelector('input[type="range"]');
  var out = fig.querySelector('[data-out]');
  var marker = svg.querySelector('[data-now]');
  var phase = 'alpha';
  var clear = 0;

  function at(temperature) { return 24 + temperature * 0.28; }

  function strain() {
    svg.setAttribute('data-strain', '');
    window.clearTimeout(clear);
    clear = window.setTimeout(function () { svg.removeAttribute('data-strain'); }, 1600);
  }

  function update() {
    var temperature = Number(input.value);
    out.textContent = temperature + ' °C';
    marker.setAttribute('transform', 'translate(' + at(temperature).toFixed(1) + ' 0)');
    var next = temperature >= 572 ? 'beta' : 'alpha';
    if (next === phase) return;
    phase = next;
    svg.setAttribute('data-phase', next);
    strain();
    kit.say(next === 'beta'
      ? 'About 572 °C passed on the way up: alpha quartz turns to beta quartz, a volume change of 2 per cent, by Shepard.'
      : 'About 572 °C passed on the way down: beta quartz reverts to alpha quartz, and Shepard says this change may shatter a piece.');
  }

  input.addEventListener('input', update);
  input.addEventListener('change', update);
  update();
});
