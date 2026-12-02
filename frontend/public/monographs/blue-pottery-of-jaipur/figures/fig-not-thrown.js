BP.figure('fig-not-thrown', function (fig, kit) {
  'use strict';
  var svg = fig.querySelector('svg[data-fit]');
  var keys = Array.prototype.slice.call(fig.querySelectorAll('.fig-key [data-row]'));
  var timers = [];

  function clear() {
    timers.forEach(function (timer) { window.clearTimeout(timer); });
    timers = [];
    Array.prototype.slice.call(svg.querySelectorAll('.row')).forEach(function (row) { row.classList.remove('is-start', 'is-turning'); });
  }

  function press(name) {
    clear();
    var key = keys.filter(function (each) { return each.getAttribute('data-row') === name; })[0];
    keys.forEach(function (each) { each.setAttribute('aria-pressed', String(each === key)); });
    svg.setAttribute('data-on', name);
    kit.say(key.getAttribute('data-say'));
    if (kit.reduced()) return;
    var row = svg.querySelector('.row[data-row="' + name + '"]');
    row.classList.add('is-start', 'is-turning');
    row.getBoundingClientRect();
    timers.push(window.setTimeout(function () { row.classList.remove('is-start'); }, 60));
    timers.push(window.setTimeout(function () { row.classList.remove('is-turning'); }, 1800));
  }

  function release() {
    clear();
    keys.forEach(function (each) { each.setAttribute('aria-pressed', 'false'); });
    svg.removeAttribute('data-on');
    kit.say('All four bodies shown at rest.');
  }

  keys.forEach(function (key, at) {
    key.tabIndex = at === 0 ? 0 : -1;
    key.addEventListener('click', function () {
      if (key.getAttribute('aria-pressed') === 'true') release(); else press(key.getAttribute('data-row'));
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
  kit.onMotion(function () { if (kit.reduced()) clear(); });
  kit.seen(function (on) { if (!on) clear(); });
});
