BP.figure('fig-hist-parents', function (fig, kit) {
  'use strict';
  var tree = fig.querySelector('.hp-grid');
  var bar = fig.querySelector('[data-hp-tools]');
  if (!tree || !bar) return;
  var buttons = Array.prototype.slice.call(bar.querySelectorAll('button'));
  var words = {
    all: 'Every source shown: eleven claims across Italy and Europe, Persia and India.',
    ab: 'Records and papers only: six claims, four for Italy and Europe and two for India; none for Persia.'
  };
  function choose(button, focus) {
    var only = button.getAttribute('data-only');
    tree.setAttribute('data-only', only);
    buttons.forEach(function (other) {
      var on = other === button;
      other.setAttribute('aria-pressed', String(on));
      other.tabIndex = on ? 0 : -1;
    });
    if (focus) button.focus();
    kit.say(words[only] || '');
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
      choose(next, true);
    });
  });
});
