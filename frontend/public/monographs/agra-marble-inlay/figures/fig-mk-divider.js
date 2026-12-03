BP.figure('fig-mk-divider', function (fig, kit) {
  'use strict';
  var svg = fig.querySelector('.fig-body svg');
  var bar = fig.querySelector('[data-dv-tools]');
  var list = fig.querySelector('[data-dv-list]');
  if (!svg || !bar || !list) return;
  var buttons = Array.prototype.slice.call(bar.querySelectorAll('button'));
  var groups = Array.prototype.slice.call(svg.querySelectorAll('.dv-s'));
  var items = Array.prototype.slice.call(list.querySelectorAll('li'));
  function show(step, focus) {
    svg.setAttribute('data-upto', String(step));
    groups.forEach(function (g) {
      var s = Number(g.getAttribute('data-s'));
      var hide = s > step || (g.getAttribute('data-only') === '1' && step > 2);
      g.classList.toggle('off', hide);
    });
    items.forEach(function (li, i) { li.classList.toggle('on', i === step - 1); });
    buttons.forEach(function (b) {
      var on = Number(b.getAttribute('data-step')) === step;
      b.setAttribute('aria-pressed', String(on));
      b.tabIndex = on ? 0 : -1;
      if (on && focus) b.focus();
    });
    kit.say('Step ' + step + ' of 5. ' + (items[step - 1] ? items[step - 1].textContent : ''));
  }
  buttons.forEach(function (b, i) {
    b.addEventListener('click', function () { show(Number(b.getAttribute('data-step')), false); });
    b.addEventListener('keydown', function (e) {
      var next = null;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = buttons[(i + 1) % buttons.length];
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = buttons[(i + buttons.length - 1) % buttons.length];
      else if (e.key === 'Home') next = buttons[0];
      else if (e.key === 'End') next = buttons[buttons.length - 1];
      if (!next) return;
      e.preventDefault();
      show(Number(next.getAttribute('data-step')), true);
    });
  });
});
