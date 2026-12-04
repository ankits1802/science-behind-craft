BP.figure('fig-mak-reserve', function (fig, kit) {
  'use strict';
  var stage = fig.querySelector('[data-stage]');
  var bar = fig.querySelector('.seg[role="toolbar"]');
  var label = fig.querySelector('.seg-l');
  if (!stage || !bar) return;
  var buttons = Array.prototype.slice.call(bar.querySelectorAll('button'));
  var words = {
    big: 'Cut into slices of 6.5 million tonnes, the year’s output on page 9: one slice is longer than the whole 5.5 million tons of deposit.',
    small: 'Cut into slices of 6.5 lakh tons, the year’s output on page 11.'
  };
  bar.hidden = false;
  if (label) label.hidden = false;
  stage.setAttribute('data-cut', 'big');
  buttons.forEach(function (button) { button.tabIndex = button.getAttribute('aria-pressed') === 'true' ? 0 : -1; });
  function choose(button, focus) {
    var key = button.getAttribute('data-cut');
    buttons.forEach(function (other) {
      var on = other === button;
      other.setAttribute('aria-pressed', String(on));
      other.tabIndex = on ? 0 : -1;
    });
    stage.setAttribute('data-cut', key);
    if (focus) button.focus();
    kit.say(words[key]);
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
