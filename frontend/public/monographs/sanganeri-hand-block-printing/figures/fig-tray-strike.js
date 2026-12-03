BP.figure('fig-tray-strike', function (fig, kit) {
  'use strict';
  var svg = fig.querySelector('.ts-svg');
  var ctl = fig.querySelector('.ts-ctl');
  var buttons = Array.prototype.slice.call(ctl.querySelectorAll('[data-run]'));
  var SAID = {
    charge: 'Charge: the block is lowered onto the pad, and the colour wets its relief.',
    strike: 'Strike: the fist presses the block onto the cloth, and the padded bench yields beneath it.'
  };
  buttons.forEach(function (button) {
    button.addEventListener('click', function () {
      var run = button.getAttribute('data-run');
      svg.classList.remove('run-charge', 'run-strike');
      if (!kit.reduced()) {
        svg.getBoundingClientRect();
        svg.classList.add('run-' + run);
      }
      kit.say(SAID[run]);
    });
  });
  svg.addEventListener('animationend', function () { svg.classList.remove('run-charge', 'run-strike'); });
  ctl.hidden = false;
});
