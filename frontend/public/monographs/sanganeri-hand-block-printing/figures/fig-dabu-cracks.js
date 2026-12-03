BP.figure('fig-dabu-cracks', function (fig, kit) {
  'use strict';
  var art = fig.querySelector('.dc-art');
  var keys = Array.prototype.slice.call(fig.querySelectorAll('button[data-state]'));
  var SAY = {
    crust: 'Crust on, after the dip: the indigo has entered only along the cracks; the thin crust has none.',
    washed: 'Washed off: the motifs show blue veins where the cracks were, fine and close under the thick crust, fewer and bolder under the thicker.'
  };

  function choose(key) {
    var state = key.getAttribute('data-state');
    art.setAttribute('data-state', state);
    keys.forEach(function (each) { each.setAttribute('aria-pressed', String(each === key)); });
    kit.say(SAY[state]);
  }

  keys.forEach(function (key, at) {
    key.tabIndex = key.getAttribute('aria-pressed') === 'true' ? 0 : -1;
    key.addEventListener('click', function () { choose(key); });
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
