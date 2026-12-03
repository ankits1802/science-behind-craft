BP.figure('fig-place-map', function (fig, kit) {
  'use strict';
  var stage = fig.querySelector('[data-stage]');
  var bars = Array.prototype.slice.call(fig.querySelectorAll('.fig-key'));
  if (!stage || !bars.length) return;
  var all = Array.prototype.slice.call(fig.querySelectorAll('.fig-key button'));
  function show(key) {
    all.forEach(function (button) { button.setAttribute('aria-pressed', String(button.getAttribute('data-k') === key)); });
    if (key) stage.setAttribute('data-on', key); else stage.removeAttribute('data-on');
    var chosen = all.filter(function (button) { return button.getAttribute('data-k') === key; })[0];
    kit.say(chosen ? chosen.getAttribute('data-say') : stage.getAttribute('data-all'));
  }
  bars.forEach(function (bar) {
    var buttons = Array.prototype.slice.call(bar.querySelectorAll('button'));
    function focusAt(at) {
      buttons.forEach(function (button, index) { button.tabIndex = index === at ? 0 : -1; });
      buttons[at].focus();
    }
    buttons.forEach(function (button, at) {
      button.addEventListener('click', function () {
        show(button.getAttribute('aria-pressed') === 'true' ? null : button.getAttribute('data-k'));
      });
      button.addEventListener('keydown', function (event) {
        var last = buttons.length - 1;
        var next = { ArrowRight: at === last ? 0 : at + 1, ArrowDown: at === last ? 0 : at + 1, ArrowLeft: at === 0 ? last : at - 1, ArrowUp: at === 0 ? last : at - 1, Home: 0, End: last }[event.key];
        if (next === undefined) return;
        event.preventDefault();
        focusAt(next);
      });
    });
  });
});
