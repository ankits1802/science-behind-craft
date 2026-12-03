BP.figure('fig-iron-tannin', function (fig, kit) {
  'use strict';
  var art = fig.querySelector('.it-art');
  var keys = Array.prototype.slice.call(fig.querySelectorAll('[data-ox]')).filter(function (el) { return el.tagName === 'BUTTON'; });
  var SAY = {
    '2': 'As printed: the iron is ferrous, Fe2+, joined to the tannin as ferrous tannate.',
    '3': 'In the air: oxygen turns the iron ferric, Fe3+, the darker ferric tannate black.'
  };

  function choose(key) {
    var ox = key.getAttribute('data-ox');
    art.setAttribute('data-ox', ox);
    keys.forEach(function (each) { each.setAttribute('aria-pressed', String(each === key)); });
    kit.say(SAY[ox]);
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
