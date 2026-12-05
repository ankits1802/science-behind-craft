BP.figure('fig-barak-clump', function (fig, kit) {
  'use strict';
  var stage = fig.querySelector('.br-st');
  var bar = fig.querySelector('.fig-key[role="toolbar"]');
  if (!stage || !bar) return;
  var buttons = Array.prototype.slice.call(bar.querySelectorAll('button'));
  var words = {
    '1': 'One culm on its rhizome.',
    '2': 'A bud on the rhizome has grown a neck, a new rhizome and a new culm.',
    '3': 'A bud on the new rhizome has sent up a shoot.',
    '4': 'The oldest culm is cut and sold; its root stays in the soil for the carver.'
  };
  bar.hidden = false;
  function show(button, speak) {
    var key = button.getAttribute('data-c');
    buttons.forEach(function (other) {
      other.setAttribute('aria-pressed', String(other === button));
      other.tabIndex = other === button ? 0 : -1;
    });
    if (key === '4') stage.removeAttribute('data-show'); else stage.setAttribute('data-show', key);
    if (speak) kit.say(words[key]);
  }
  show(buttons[buttons.length - 1], false);
  buttons.forEach(function (button, index) {
    button.addEventListener('click', function () { show(button, true); });
    button.addEventListener('keydown', function (event) {
      var next = null;
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = buttons[(index + 1) % buttons.length];
      else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = buttons[(index + buttons.length - 1) % buttons.length];
      else if (event.key === 'Home') next = buttons[0];
      else if (event.key === 'End') next = buttons[buttons.length - 1];
      if (!next) return;
      event.preventDefault();
      next.focus();
      show(next, true);
    });
  });
});
