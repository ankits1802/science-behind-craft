BP.figure('fig-cobalt-blue', function (fig, kit) {
  'use strict';
  var site = fig.querySelector('[data-site]');
  var keys = Array.prototype.slice.call(fig.querySelectorAll('[data-coord] button'));
  var SAID = {
    four: 'Four oxygens around each cobalt ion: blue cobalt silicate, which absorbs yellow light, so blue is seen.',
    six: 'Six oxygens around each cobalt ion: pink cobalt silicate. The coordination changes which light is absorbed.'
  };

  function show(k) {
    keys.forEach(function (key) { key.setAttribute('aria-pressed', String(key.getAttribute('data-k') === k)); });
    site.setAttribute('data-k', k);
    kit.say(SAID[k]);
  }

  keys.forEach(function (key, at) {
    key.tabIndex = key.getAttribute('aria-pressed') === 'true' ? 0 : -1;
    key.addEventListener('click', function () { show(key.getAttribute('data-k')); });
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
