BP.figure('fig-harvest-wait', function (fig, kit) {
  'use strict';
  var bar = fig.querySelector('.fig-key[role="toolbar"]');
  if (!bar) return;
  var buttons = Array.prototype.slice.call(bar.querySelectorAll('button'));
  var words = {
    now: 'Carved soon: side roots cut and washed, dried two to three hours, then carved in a day, two or three days, or a week.',
    store: 'Stored first: washed, the mud partly cleaned, kept indoors, and carved six months to two years after it was dug.'
  };
  bar.hidden = false;
  buttons.forEach(function (button, index) { button.tabIndex = index === 0 ? 0 : -1; });
  function choose(button) {
    var key = button.getAttribute('data-c');
    var on = button.getAttribute('aria-pressed') !== 'true';
    buttons.forEach(function (other) {
      other.setAttribute('aria-pressed', String(on && other === button));
      other.tabIndex = other === button ? 0 : -1;
    });
    if (on) fig.setAttribute('data-on', key); else fig.removeAttribute('data-on');
    kit.say(on ? words[key] : 'Both ways shown.');
  }
  buttons.forEach(function (button, index) {
    button.addEventListener('click', function () { choose(button); });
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
