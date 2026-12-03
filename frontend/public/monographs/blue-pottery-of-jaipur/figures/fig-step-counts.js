BP.figure('fig-step-counts', function (fig, kit) {
  'use strict';
  var svg = fig.querySelector('.fig-body svg');
  var keys = Array.prototype.slice.call(fig.querySelectorAll('[data-part]'));

  function show(part) {
    keys.forEach(function (key) { key.setAttribute('aria-pressed', String(key.getAttribute('data-part') === part)); });
    if (part === null) {
      svg.removeAttribute('data-on');
      kit.say('All three documents shown.');
      return;
    }
    svg.setAttribute('data-on', part);
    var key = keys.filter(function (each) { return each.getAttribute('data-part') === part; })[0];
    kit.say(key.getAttribute('data-name') + '.');
  }

  function focusKey(at) {
    keys.forEach(function (key, index) { key.tabIndex = index === at ? 0 : -1; });
    keys[at].focus();
  }

  keys.forEach(function (key, at) {
    key.tabIndex = at === 0 ? 0 : -1;
    key.addEventListener('click', function () {
      show(key.getAttribute('aria-pressed') === 'true' ? null : key.getAttribute('data-part'));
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
