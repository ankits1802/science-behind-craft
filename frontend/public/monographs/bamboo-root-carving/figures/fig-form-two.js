BP.figure('fig-form-two', function (fig, kit) {
  'use strict';
  var ph = fig.querySelector('.ph[data-turned]');
  var over = ph && ph.querySelector('svg[data-show]');
  var buttons = Array.prototype.slice.call(fig.querySelectorAll('.seg button'));
  var turn = fig.querySelector('.ft-turn');
  if (!ph || !over || !buttons.length || !turn) return;
  var words = {
    both: 'Both faces outlined: Shiva’s above, the second face below his chin.',
    '1': 'Face 1 outlined: Shiva’s face, the right way up.',
    '2': 'Face 2 outlined: the second face, carved upside down below Shiva’s chin.'
  };
  function show(at, focus) {
    over.setAttribute('data-show', at);
    buttons.forEach(function (b) {
      var on = b.getAttribute('data-show') === at;
      b.setAttribute('aria-pressed', String(on));
      b.tabIndex = on ? 0 : -1;
      if (on && focus) b.focus();
    });
    kit.say(words[at]);
  }
  buttons.forEach(function (b, i) {
    b.addEventListener('click', function () { show(b.getAttribute('data-show'), false); });
    b.addEventListener('keydown', function (e) {
      var next = null;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = buttons[(i + 1) % buttons.length];
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = buttons[(i + buttons.length - 1) % buttons.length];
      else if (e.key === 'Home') next = buttons[0];
      else if (e.key === 'End') next = buttons[buttons.length - 1];
      if (!next) return;
      e.preventDefault();
      show(next.getAttribute('data-show'), true);
    });
  });
  turn.addEventListener('click', function () {
    var turned = ph.getAttribute('data-turned') !== 'true';
    ph.setAttribute('data-turned', String(turned));
    turn.setAttribute('aria-pressed', String(turned));
    kit.say(turned ? 'The piece turned over: the second face now reads the right way up, and Shiva’s is upside down.' : 'The piece the right way up again: Shiva’s face above.');
  });
});
