BP.figure('fig-mkt-one', function (fig, kit) {
  'use strict';
  var bar = fig.querySelector('.oc-keys');
  if (!bar) return;
  var buttons = Array.prototype.slice.call(bar.querySelectorAll('button'));
  var words = {
    first: 'Before it is copied: a thing made in bamboo sells at 150 rupees. The root’s one piece stands alone.',
    copied: 'Once copied: the same thing falls to 80 rupees. The root’s piece is not duplicated.'
  };
  function show(state, announce) {
    fig.setAttribute('data-state', state);
    buttons.forEach(function (b) {
      var on = b.getAttribute('data-state') === state;
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      b.tabIndex = on ? 0 : -1;
    });
    if (announce) kit.say(words[state]);
  }
  buttons.forEach(function (b, i) {
    b.addEventListener('click', function () { show(b.getAttribute('data-state'), true); });
    b.addEventListener('keydown', function (e) {
      var n = null;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') n = (i + 1) % buttons.length;
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') n = (i - 1 + buttons.length) % buttons.length;
      if (e.key === 'Home') n = 0;
      if (e.key === 'End') n = buttons.length - 1;
      if (n === null) return;
      e.preventDefault();
      buttons[n].focus();
      show(buttons[n].getAttribute('data-state'), true);
    });
  });
  bar.hidden = false;
  show('copied', false);
});
