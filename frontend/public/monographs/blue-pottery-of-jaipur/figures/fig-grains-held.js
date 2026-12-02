BP.figure('fig-grains-held', function (fig, kit) {
  'use strict';
  var svg = fig.querySelector('svg[data-state]');
  var keys = Array.prototype.slice.call(fig.querySelectorAll('.seg [data-state]'));
  var notes = Array.prototype.slice.call(fig.querySelectorAll('.states [data-state]'));

  function show(state) {
    svg.setAttribute('data-state', state);
    keys.forEach(function (key) { key.setAttribute('aria-pressed', String(key.getAttribute('data-state') === state)); });
    notes.forEach(function (note) { note.classList.toggle('is-on', note.getAttribute('data-state') === state); });
    var key = keys.filter(function (each) { return each.getAttribute('data-state') === state; })[0];
    kit.say(key.getAttribute('data-say'));
  }

  keys.forEach(function (key, at) {
    key.tabIndex = key.getAttribute('aria-pressed') === 'true' ? 0 : -1;
    key.addEventListener('click', function () { show(key.getAttribute('data-state')); });
    key.addEventListener('keydown', function (event) {
      var last = keys.length - 1;
      var next = { ArrowRight: at === last ? 0 : at + 1, ArrowDown: at === last ? 0 : at + 1, ArrowLeft: at === 0 ? last : at - 1, ArrowUp: at === 0 ? last : at - 1, Home: 0, End: last }[event.key];
      if (next === undefined) return;
      event.preventDefault();
      keys.forEach(function (other, index) { other.tabIndex = index === next ? 0 : -1; });
      keys[next].focus();
    });
  });
});
