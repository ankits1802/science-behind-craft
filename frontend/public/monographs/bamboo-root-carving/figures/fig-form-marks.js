BP.figure('fig-form-marks', function (fig, kit) {
  'use strict';
  var grid = fig.querySelector('.fg-grid[data-sheet]');
  var buttons = Array.prototype.slice.call(fig.querySelectorAll('.seg button'));
  if (!grid || !buttons.length) return;
  var words = {
    on: 'The marks are laid on the piece where its features lie.',
    off: 'The finished piece alone, without its marks.'
  };
  function show(at, focus) {
    grid.setAttribute('data-sheet', at);
    buttons.forEach(function (b) {
      var on = b.getAttribute('data-sheet') === at;
      b.setAttribute('aria-pressed', String(on));
      b.tabIndex = on ? 0 : -1;
      if (on && focus) b.focus();
    });
    kit.say(words[at]);
  }
  buttons.forEach(function (b, i) {
    b.addEventListener('click', function () { show(b.getAttribute('data-sheet'), false); });
    b.addEventListener('keydown', function (e) {
      var next = null;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = buttons[(i + 1) % buttons.length];
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = buttons[(i + buttons.length - 1) % buttons.length];
      else if (e.key === 'Home') next = buttons[0];
      else if (e.key === 'End') next = buttons[buttons.length - 1];
      if (!next) return;
      e.preventDefault();
      show(next.getAttribute('data-sheet'), true);
    });
  });
});
