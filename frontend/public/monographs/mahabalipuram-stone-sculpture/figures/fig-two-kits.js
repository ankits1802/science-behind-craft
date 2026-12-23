BP.figure('fig-two-kits', function (fig, kit) {
  'use strict';
  function all(selector) { return Array.prototype.slice.call(fig.querySelectorAll(selector)); }
  function rove(bar) {
    var buttons = Array.prototype.slice.call(bar.querySelectorAll('button'));
    function hold(target) { buttons.forEach(function (button) { button.tabIndex = button === target ? 0 : -1; }); }
    bar.addEventListener('focusin', function (event) { if (buttons.indexOf(event.target) >= 0) hold(event.target); });
    bar.addEventListener('keydown', function (event) {
      var at = buttons.indexOf(document.activeElement);
      var step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
      if (at < 0 || !step) return;
      event.preventDefault();
      buttons[(at + step + buttons.length) % buttons.length].focus();
    });
    hold(buttons[0]);
    bar.hidden = false;
    return buttons;
  }
  var button = rove(fig.querySelector('.tk-keys'))[0];
  var thin = fig.querySelector('.tk-soft');
  var laid = false;
  button.addEventListener('click', function () {
    laid = !laid;
    button.setAttribute('aria-pressed', String(laid));
    Array.prototype.forEach.call(thin.children, function (rod, at) { rod.setAttribute('transform', laid ? 'translate(0 ' + (44 + at * 30 - (184 + at * 11)) + ')' : ''); });
    kit.say(laid ? 'Every soft-stone chisel reaches past the hard-stone one under it, and is thinner than it.' : 'The two kits are apart again.');
  });
});
