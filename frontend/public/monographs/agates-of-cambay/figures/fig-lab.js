BP.figure('fig-lab', function (fig, kit) {
  'use strict';
  var stage = fig.querySelector('[data-stage]');
  var verdict = fig.querySelector('[data-verdict]');
  var reset = fig.querySelector('[data-reset]');
  var buttons = Array.prototype.slice.call(fig.querySelectorAll('button[data-c]'));
  if (!stage || !verdict || !reset || !buttons.length) return;
  var words = {sun: 'cracked', low: 'salmon, not red', high: 'without its colour', raw: 'rough, because raw stone is harder to chip', one: 'holed only half way, so the cord stops inside', dry: 'well cut, in a cloud of dust'};
  var against = { low: 'high', high: 'low' };
  var sound = verdict.textContent;
  function draw() {
    var on = buttons.filter(function (one) { return one.getAttribute('aria-pressed') === 'true'; }).map(function (one) { return one.getAttribute('data-c'); });
    stage.setAttribute('data-on', on.join(' '));
    var told = on.length ? 'This bead is ' + on.map(function (key) { return words[key]; }).join('; ') + '.' : sound;
    verdict.textContent = told;
    stage.setAttribute('aria-label', told);
    reset.disabled = !on.length;
    kit.say(told);
  }
  buttons.forEach(function (button) {
    button.hidden = false;
    button.closest('.sw').querySelector('[data-name]').hidden = true;
    button.addEventListener('click', function () {
      var now = button.getAttribute('aria-pressed') !== 'true';
      button.setAttribute('aria-pressed', String(now));
      buttons.forEach(function (other) { if (now && other.getAttribute('data-c') === against[button.getAttribute('data-c')]) other.setAttribute('aria-pressed', 'false'); });
      draw();
    });
  });
  reset.hidden = false;
  reset.disabled = true;
  reset.addEventListener('click', function () {
    buttons.forEach(function (one) { one.setAttribute('aria-pressed', 'false'); });
    draw();
    buttons[0].focus();
  });
});
