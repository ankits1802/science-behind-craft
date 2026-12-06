BP.figure('fig-mk-kit', function (fig, kit) {
  'use strict';
  var buttons = Array.prototype.slice.call(fig.querySelectorAll('.kt-bar button'));
  if (!buttons.length) return;
  var words = {
    all: 'All four sheets: the plain, rock and khail chisels and the hammer.',
    plain: 'The Plain Battal, the flat chisels: tools 1 to 4.',
    rock: 'The Rock Battal, the rough chisels: tools 5 to 9.',
    khail: 'The Khail Battal, the gouges: tools 10 to 17.',
    strike: 'The hammer, with the pencil and the glue.'
  };
  function show(fam, focus) {
    fig.setAttribute('data-fam', fam);
    buttons.forEach(function (b) {
      var on = b.getAttribute('data-fam') === fam;
      b.setAttribute('aria-pressed', String(on));
      b.tabIndex = on ? 0 : -1;
      if (on && focus) b.focus();
    });
    kit.say(words[fam]);
  }
  buttons.forEach(function (b, i) {
    b.addEventListener('click', function () { show(b.getAttribute('data-fam'), false); });
    b.addEventListener('keydown', function (e) {
      var next = null;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = buttons[(i + 1) % buttons.length];
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = buttons[(i + buttons.length - 1) % buttons.length];
      else if (e.key === 'Home') next = buttons[0];
      else if (e.key === 'End') next = buttons[buttons.length - 1];
      if (!next) return;
      e.preventDefault();
      show(next.getAttribute('data-fam'), true);
    });
  });
});
