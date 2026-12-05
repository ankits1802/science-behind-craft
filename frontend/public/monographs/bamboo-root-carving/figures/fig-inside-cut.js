BP.figure('fig-inside-cut', function (fig, kit) {
  'use strict';
  var stage = fig.querySelector('.ct-faces');
  var bar = fig.querySelector('.fig-key[role="toolbar"]');
  if (!stage || !bar) return;
  var buttons = Array.prototype.slice.call(bar.querySelectorAll('button'));
  var frames = Array.prototype.slice.call(stage.querySelectorAll('.frame[data-f]'));
  var words = {
    '0': 'Cut across: each bundle shows as a round dot, as on the necklace.',
    '60': 'Cut slanting, at 60 degrees: each dot draws out to a dash twice as long, as on the cheek.',
    '88': 'Cut nearly along: the dashes run into streaks.'
  };
  bar.hidden = false;
  function show(button, speak) {
    var key = button.getAttribute('data-c');
    buttons.forEach(function (other) {
      other.setAttribute('aria-pressed', String(other === button));
      other.tabIndex = other === button ? 0 : -1;
    });
    frames.forEach(function (frame) {
      frame.classList.toggle('on', frame.getAttribute('data-f') === key);
    });
    stage.setAttribute('data-on', key);
    if (speak) kit.say(words[key]);
  }
  show(buttons[0], false);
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
