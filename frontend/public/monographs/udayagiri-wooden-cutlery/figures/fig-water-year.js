BP.figure('fig-water-year', function (fig, kit) {
  'use strict';
  var stage = fig.querySelector('[data-stage]');
  var bar = fig.querySelector('.yr-key');
  if (!stage || !bar) return;
  var buttons = Array.prototype.slice.call(bar.querySelectorAll('button'));
  var lit = Array.prototype.slice.call(fig.querySelectorAll('[data-m]')).filter(function (el) { return el.tagName !== 'BUTTON'; });
  var points = Array.prototype.slice.call(fig.querySelectorAll('.yr-pt'));
  bar.hidden = false;
  buttons.forEach(function (button, index) { button.tabIndex = index === 0 ? 0 : -1; });
  function show(button) {
    var on = button && button.getAttribute('aria-pressed') !== 'true';
    var m = on ? button.getAttribute('data-m') : null;
    buttons.forEach(function (other) {
      other.setAttribute('aria-pressed', String(on && other === button));
      if (button) other.tabIndex = other === button ? 0 : -1;
    });
    lit.forEach(function (el) { el.classList.toggle('is-on', m !== null && el.getAttribute('data-m') === m); });
    var lo = on ? button.getAttribute('data-lo') : null;
    var hi = on ? button.getAttribute('data-hi') : null;
    points.forEach(function (pt) {
      var v = pt.getAttribute('data-rh');
      pt.classList.toggle('is-on', on && (v === lo || v === hi));
    });
    if (on) stage.setAttribute('data-on', m); else stage.removeAttribute('data-on');
    kit.say(on ? button.getAttribute('data-say') : 'Every month shown.');
  }
  buttons.forEach(function (button, index) {
    button.addEventListener('click', function () { show(button); });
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
