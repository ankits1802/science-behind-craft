BP.figure('fig-mak-bands', function (fig, kit) {
  'use strict';
  var stage = fig.querySelector('[data-stage]');
  var bar = fig.querySelector('.fig-key[role="toolbar"]');
  if (!stage || !bar) return;
  var buttons = Array.prototype.slice.call(bar.querySelectorAll('button'));
  var words = {
    '1': 'Band 1, the Devi-Gunawati range, farthest east: the best Makrana White, from quarries at Chousira, Ulodi and Pahad Kuan.',
    '2': 'Band 2, the Dungri range.',
    '3': 'Band 3, the Pink range.',
    '4': 'Band 4, the Makrana Kumhari range.',
    '5': 'Band 5, the Borawar Kumhari range, farthest west.'
  };
  bar.hidden = false;
  buttons.forEach(function (button, index) { button.tabIndex = index === 0 ? 0 : -1; });
  function choose(button, focus) {
    var on = button.getAttribute('aria-pressed') !== 'true';
    buttons.forEach(function (other) {
      other.setAttribute('aria-pressed', String(on && other === button));
      other.tabIndex = other === button ? 0 : -1;
    });
    if (on) stage.setAttribute('data-on', button.getAttribute('data-b')); else stage.removeAttribute('data-on');
    if (focus) button.focus();
    kit.say(on ? words[button.getAttribute('data-b')] : 'All five bands shown.');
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
