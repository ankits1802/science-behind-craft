BP.figure('fig-line-holds', function (fig, kit) {
  'use strict';
  var svg = fig.querySelector('.lh-svg');
  var ctl = fig.querySelector('.lh-ctl');
  var button = ctl.querySelector('[data-strike]');
  button.addEventListener('click', function () {
    svg.classList.remove('run');
    if (!kit.reduced()) {
      svg.getBoundingClientRect();
      svg.classList.add('run');
    }
    kit.say('Struck again: the thin paste spreads into a halo; the well-thickened paste keeps its edge.');
  });
  svg.addEventListener('animationend', function () { svg.classList.remove('run'); });
  ctl.hidden = false;
});
