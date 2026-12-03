BP.figure('fig-red-lake', function (fig, kit) {
  'use strict';
  var art = fig.querySelector('.rl-free');
  var keys = Array.prototype.slice.call(fig.querySelectorAll('button[data-model]'));
  var SAY = {
    none: 'Alizarin alone: no ring closed, and the hydrogen bond from the 1-OH to the 9-C=O drawn dotted.',
    a: 'The six-member ring: aluminium on the oxygens at 1 and 9.',
    b: 'The five-member ring: aluminium on the oxygens at 1 and 2.',
    both: 'Both rings: they share the oxygen at 1 and differ in the second.'
  };

  function choose(key) {
    var model = key.getAttribute('data-model');
    art.setAttribute('data-model', model);
    keys.forEach(function (each) { each.setAttribute('aria-pressed', String(each === key)); });
    kit.say(SAY[model]);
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
