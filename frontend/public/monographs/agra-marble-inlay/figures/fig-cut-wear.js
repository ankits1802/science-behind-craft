BP.figure('fig-cut-wear', function (fig, kit) {
  'use strict';
  var bar = fig.querySelector('[data-wr-tools]');
  if (!bar) return;
  var buttons = Array.prototype.slice.call(bar.querySelectorAll('button'));
  var pairs = Array.prototype.slice.call(fig.querySelectorAll('g[data-pair]'));
  function show(b, focus) {
    var key = b.getAttribute('data-pair');
    pairs.forEach(function (g) { g.classList.toggle('on', g.getAttribute('data-pair') === key); });
    buttons.forEach(function (o) {
      var on = o === b;
      o.setAttribute('aria-pressed', String(on));
      o.tabIndex = on ? 0 : -1;
    });
    if (focus) b.focus();
    kit.say(b.getAttribute('data-say'));
  }
  buttons.forEach(function (b, i) {
    b.addEventListener('click', function () { show(b, false); });
    b.addEventListener('keydown', function (e) {
      var next = null;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = buttons[(i + 1) % buttons.length];
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = buttons[(i + buttons.length - 1) % buttons.length];
      else if (e.key === 'Home') next = buttons[0];
      else if (e.key === 'End') next = buttons[buttons.length - 1];
      if (!next) return;
      e.preventDefault();
      show(next, true);
    });
  });
});
