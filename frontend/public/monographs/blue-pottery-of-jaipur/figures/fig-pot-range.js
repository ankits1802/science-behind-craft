BP.figure('fig-pot-range', function (fig, kit) {
  'use strict';
  var cab = fig.querySelector('[data-cab]');
  var keys = Array.prototype.slice.call(fig.querySelectorAll('[data-source]'));
  var items = Array.prototype.slice.call(cab.querySelectorAll('.pr-it'));
  var shelves = Array.prototype.slice.call(cab.querySelectorAll('.pr-shelf'));

  function clear() {
    items.concat(shelves).forEach(function (el) { el.classList.remove('is-lit'); });
  }

  function show(key) {
    clear();
    keys.forEach(function (button) { button.setAttribute('aria-pressed', String(button === key)); });
    if (!key) {
      cab.removeAttribute('data-lit');
      kit.say('Every object shown.');
      return;
    }
    cab.setAttribute('data-lit', '');
    var named = (key.getAttribute('data-items') || '').split(' ').filter(Boolean);
    named.forEach(function (name) {
      var item = cab.querySelector('.pr-it-' + name);
      if (item) item.classList.add('is-lit');
    });
    var shelf = cab.querySelector('.pr-shelf-' + key.getAttribute('data-shelf'));
    if (shelf) shelf.classList.add('is-lit');
    kit.say(key.textContent + ': ' + (named.length ? named.length + (named.length === 1 ? ' object' : ' objects') + ' named.' : 'no object named, only the shelf.'));
  }

  keys.forEach(function (key, at) {
    key.addEventListener('click', function () { show(key.getAttribute('aria-pressed') === 'true' ? null : key); });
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
