BP.figure('fig-mak-cost', function (fig, kit) {
  'use strict';
  var stage = fig.querySelector('[data-stage]');
  var bar = fig.querySelector('.fig-key[role="toolbar"]');
  if (!stage || !bar) return;
  var buttons = Array.prototype.slice.call(bar.querySelectorAll('button'));
  var words = [
    'Socio-economics, weight 165: every cell a gain; score +4950.',
    'Soil and land use, weight 165: score −2805, the largest harm.',
    'Air and noise, weight 130: every cell a harm; score −2080.',
    'Health and safety, weight 135: score −1485.',
    'Aesthetics, weight 100: one gain among six harms; score −1200.',
    'Water resources, weight 100: score −900.'
  ];
  bar.hidden = false;
  buttons.forEach(function (button, index) { button.tabIndex = index === 0 ? 0 : -1; });
  function choose(button, focus) {
    var on = button.getAttribute('aria-pressed') !== 'true';
    var key = button.getAttribute('data-r');
    buttons.forEach(function (other) {
      other.setAttribute('aria-pressed', String(on && other === button));
      other.tabIndex = other === button ? 0 : -1;
    });
    if (on) stage.setAttribute('data-on', key); else stage.removeAttribute('data-on');
    if (focus) button.focus();
    kit.say(on ? words[Number(key)] : 'All six rows shown; the study’s total is −3875.');
  }
  buttons.forEach(function (button, index) {
    button.addEventListener('click', function () { choose(button, false); });
    button.addEventListener('keydown', function (event) {
      var next = null;
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = buttons[(index + 1) % buttons.length];
      else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = buttons[(index + buttons.length - 1) % buttons.length];
      else if (event.key === 'Home') next = buttons[0];
      else if (event.key === 'End') next = buttons[buttons.length - 1];
      if (!next) return;
      event.preventDefault();
      buttons.forEach(function (other) { other.tabIndex = other === next ? 0 : -1; });
      next.focus();
    });
  });
});
