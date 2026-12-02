BP.figure('fig-quartz-step', function (fig, kit) {
  'use strict';
  var svg = fig.querySelector('.fig-body svg');
  var input = fig.querySelector('input[type="range"]');
  var out = fig.querySelector('[data-out]');
  var marker = svg.querySelector('[data-now]');
  var phase = 'alpha';

  function at(temperature) { return 24 + temperature * 0.28; }

  function update() {
    var temperature = Number(input.value);
    out.textContent = temperature + ' °C';
    marker.setAttribute('transform', 'translate(' + at(temperature).toFixed(1) + ' 0)');
    if (temperature >= 500 && temperature <= 600) svg.setAttribute('data-strain', '');
    else svg.removeAttribute('data-strain');
    var next = temperature >= 573 ? 'beta' : 'alpha';
    if (next === phase) return;
    phase = next;
    svg.setAttribute('data-phase', next);
    kit.say(next === 'beta'
      ? '573 °C passed on the way up: alpha quartz turns to beta quartz, each grain about 2 per cent larger in volume, straining the body around it.'
      : '573 °C passed on the way down: beta quartz turns back to alpha quartz and the grains shrink, straining the body again.');
  }

  input.addEventListener('input', update);
  input.addEventListener('change', update);
  update();
});
