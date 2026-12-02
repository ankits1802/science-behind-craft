BP.figure('fig-copper-fan', function (fig, kit) {
  'use strict';
  var fan = fig.querySelector('[data-fan]');
  var keys = Array.prototype.slice.call(fig.querySelectorAll('[data-sides] button'));
  var SAID = {
    tq: 'With significant alkali or tin in the glaze, copper gives a bluish to turquoise shade. Readings 1 to 4 name that colour.',
    gr: 'In a high-lead glaze, copper turns green. Readings 5 to 8 name that colour.'
  };

  function show(side) {
    keys.forEach(function (key) { key.setAttribute('aria-pressed', String(key.getAttribute('data-side') === side)); });
    if (side === null) {
      fan.removeAttribute('data-on');
      kit.say('All eight readings shown.');
      return;
    }
    fan.setAttribute('data-on', side);
    kit.say(SAID[side]);
  }

  keys.forEach(function (key, at) {
    key.tabIndex = at === 0 ? 0 : -1;
    key.addEventListener('click', function () {
      show(key.getAttribute('aria-pressed') === 'true' ? null : key.getAttribute('data-side'));
    });
    key.addEventListener('keydown', function (event) {
      var last = keys.length - 1;
      var next = { ArrowRight: at === last ? 0 : at + 1, ArrowDown: at === last ? 0 : at + 1, ArrowLeft: at === 0 ? last : at - 1, ArrowUp: at === 0 ? last : at - 1, Home: 0, End: last }[event.key];
      if (next === undefined) return;
      event.preventDefault();
      keys.forEach(function (each, index) { each.tabIndex = index === next ? 0 : -1; });
      keys[next].focus();
    });
  });
});
