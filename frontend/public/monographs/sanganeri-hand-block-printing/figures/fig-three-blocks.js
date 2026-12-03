BP.figure('fig-three-blocks', function (fig, kit) {
  'use strict';
  var svg = fig.querySelector('.tb-svg');
  var ctl = fig.querySelector('.tb-ctl');
  var button = ctl.querySelector('[data-close]');
  button.addEventListener('click', function () {
    var closed = svg.getAttribute('data-closed') !== 'true';
    svg.setAttribute('data-closed', String(closed));
    button.setAttribute('aria-pressed', String(closed));
    button.textContent = closed ? 'Lift the blocks' : 'Lower the blocks';
    kit.say(closed ? 'The blocks lowered: outline, second outline and filler fall in register into one flower.' : 'The blocks lifted apart: each carries one part of the flower.');
  });
  ctl.hidden = false;
});
