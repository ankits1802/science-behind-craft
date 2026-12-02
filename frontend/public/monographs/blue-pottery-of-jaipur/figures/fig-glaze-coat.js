BP.figure('fig-glaze-coat', function (fig, kit) {
  'use strict';
  var section = fig.querySelector('[data-coat]');
  var keys = Array.prototype.slice.call(fig.querySelectorAll('[data-coats] button'));
  var SAID = {
    thin: 'Too thin: the coat leaves the pores exposed.',
    even: 'Even: the coat the source asks for.',
    thick: 'Too thick: the coat gives a matte finish, and can crack as it dries into bare patches after firing.'
  };

  function show(coat) {
    keys.forEach(function (key) { key.setAttribute('aria-pressed', String(key.getAttribute('data-k') === coat)); });
    if (coat === null) {
      section.removeAttribute('data-on');
      kit.say('All three coats shown.');
      return;
    }
    section.setAttribute('data-on', coat);
    kit.say(SAID[coat]);
  }

  keys.forEach(function (key, at) {
    key.tabIndex = at === 0 ? 0 : -1;
    key.addEventListener('click', function () {
      show(key.getAttribute('aria-pressed') === 'true' ? null : key.getAttribute('data-k'));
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
