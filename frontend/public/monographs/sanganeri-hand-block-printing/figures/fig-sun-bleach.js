BP.figure('fig-sun-bleach', function (fig, kit) {
  'use strict';
  var art = fig.querySelector('.sb-art');
  var keys = Array.prototype.slice.call(fig.querySelectorAll('button[data-state]'));
  var SAY = {
    bath: 'Out of the bath: the print red, the ground carrying a loose off-white or yellow tinge.',
    wet: 'Sprinkled with cow dung and water: the ground takes the water; the dyed print is less readily moistened.',
    sun: 'In the sun: the loose alizarin on the wet ground is oxidised to colourless products and the ground is white again; the red holds.'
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
