BP.figure('fig-five-districts', function (fig, kit) {
  'use strict';
  var body = fig.querySelector('.fig-body');
  var keys = Array.prototype.slice.call(fig.querySelectorAll('.fig-key button'));

  function show(id) {
    keys.forEach(function (key) { key.setAttribute('aria-pressed', String(key.getAttribute('data-d') === id)); });
    if (id === null) {
      body.removeAttribute('data-on');
      kit.say('All five districts shown.');
      return;
    }
    body.setAttribute('data-on', id);
    var key = keys.filter(function (each) { return each.getAttribute('data-d') === id; })[0];
    kit.say(key.getAttribute('data-say'));
  }

  function focusKey(at) {
    keys.forEach(function (key, index) { key.tabIndex = index === at ? 0 : -1; });
    keys[at].focus();
  }

  keys.forEach(function (key, at) {
    key.addEventListener('click', function () {
      show(key.getAttribute('aria-pressed') === 'true' ? null : key.getAttribute('data-d'));
    });
    key.addEventListener('keydown', function (event) {
      var last = keys.length - 1;
      var next = { ArrowRight: at === last ? 0 : at + 1, ArrowDown: at === last ? 0 : at + 1, ArrowLeft: at === 0 ? last : at - 1, ArrowUp: at === 0 ? last : at - 1, Home: 0, End: last }[event.key];
      if (next === undefined) return;
      event.preventDefault();
      focusKey(next);
    });
  });
});
