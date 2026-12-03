BP.figure('fig-cut-bow', function (fig, kit) {
  'use strict';
  var bar = fig.querySelector('[data-bw-tools]');
  if (!bar) return;
  var buttons = Array.prototype.slice.call(bar.querySelectorAll('button'));
  var states = Array.prototype.slice.call(fig.querySelectorAll('.bw-at'));
  var words = { draw: 'The rod drawn back toward the hand.', push: 'The rod pushed away from the hand.' };
  function show(at, focus) {
    states.forEach(function (g) {
      g.classList.toggle('ghost', g.getAttribute('data-at') !== at);
    });
    buttons.forEach(function (b) {
      var on = b.getAttribute('data-at') === at;
      b.setAttribute('aria-pressed', String(on));
      b.tabIndex = on ? 0 : -1;
      if (on && focus) b.focus();
    });
    kit.say(words[at]);
  }
  buttons.forEach(function (b, i) {
    b.addEventListener('click', function () { show(b.getAttribute('data-at'), false); });
    b.addEventListener('keydown', function (e) {
      var next = null;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = buttons[(i + 1) % buttons.length];
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = buttons[(i + buttons.length - 1) % buttons.length];
      else if (e.key === 'Home') next = buttons[0];
      else if (e.key === 'End') next = buttons[buttons.length - 1];
      if (!next) return;
      e.preventDefault();
      show(next.getAttribute('data-at'), true);
    });
  });
});
