BP.figure('fig-mk-edges', function (fig, kit) {
  'use strict';
  var buttons = Array.prototype.slice.call(fig.querySelectorAll('.kt-bar button'));
  var rows = Array.prototype.slice.call(fig.querySelectorAll('.ed-rows > li[data-edge]'));
  if (!buttons.length || !rows.length) return;
  var words = {
    all: 'All four edges and their cuts.',
    plain: 'Plain: a flat edge, which leaves the surface flat.',
    rock: 'Rock: a rough tip, which takes off the bulk and leaves a rounded volume.',
    half: 'Half khail: a half-round edge, which cuts a semicircular groove.',
    full: 'Full khail: a deeper curve, which cuts a deeper, wider groove.'
  };
  function show(edge, focus) {
    rows.forEach(function (row) { row.setAttribute('data-on', String(edge === 'all' || row.getAttribute('data-edge') === edge)); });
    buttons.forEach(function (b) {
      var on = b.getAttribute('data-edge') === edge;
      b.setAttribute('aria-pressed', String(on));
      b.tabIndex = on ? 0 : -1;
      if (on && focus) b.focus();
    });
    kit.say(words[edge]);
  }
  buttons.forEach(function (b, i) {
    b.addEventListener('click', function () { show(b.getAttribute('data-edge'), false); });
    b.addEventListener('keydown', function (e) {
      var next = null;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = buttons[(i + 1) % buttons.length];
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = buttons[(i + buttons.length - 1) % buttons.length];
      else if (e.key === 'Home') next = buttons[0];
      else if (e.key === 'End') next = buttons[buttons.length - 1];
      if (!next) return;
      e.preventDefault();
      show(next.getAttribute('data-edge'), true);
    });
  });
});
