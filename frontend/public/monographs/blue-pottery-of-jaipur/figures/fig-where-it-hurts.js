BP.figure('fig-where-it-hurts', function (fig, kit) {
  'use strict';
  var drawings = Array.prototype.slice.call(fig.querySelectorAll('svg[data-body], svg[data-ledger]'));
  var keys = Array.prototype.slice.call(fig.querySelectorAll('.fig-key [data-region]'));

  function show(region) {
    keys.forEach(function (key) { key.setAttribute('aria-pressed', String(key.getAttribute('data-region') === region)); });
    drawings.forEach(function (drawing) {
      if (region === null) drawing.removeAttribute('data-on');
      else drawing.setAttribute('data-on', region);
    });
    if (region === null) {
      kit.say('All ten rows of the table shown.');
      return;
    }
    var key = keys.filter(function (each) { return each.getAttribute('data-region') === region; })[0];
    kit.say(key.textContent + ': ' + key.getAttribute('data-n') + ' of 30 workers and ' + key.getAttribute('data-p') + ' per cent, as the table prints them.');
  }

  keys.forEach(function (key, at) {
    key.tabIndex = at === 0 ? 0 : -1;
    key.addEventListener('click', function () {
      show(key.getAttribute('aria-pressed') === 'true' ? null : key.getAttribute('data-region'));
    });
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
