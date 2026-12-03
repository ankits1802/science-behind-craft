BP.figure('fig-dough-parts', function (fig, kit) {
  'use strict';
  var grid = fig.querySelector('[data-grid]');
  var keys = Array.prototype.slice.call(fig.querySelectorAll('.fig-key [data-part]'));
  var notes = Array.prototype.slice.call(fig.querySelectorAll('.parts [data-part]'));
  var names = Array.prototype.slice.call(fig.querySelectorAll('[data-names-bar] [data-names]'));
  var naming = 'workshop';

  function roving(buttons) {
    buttons.forEach(function (button, at) {
      button.tabIndex = at === 0 ? 0 : -1;
      button.addEventListener('keydown', function (event) {
        var last = buttons.length - 1;
        var next = { ArrowRight: at === last ? 0 : at + 1, ArrowDown: at === last ? 0 : at + 1, ArrowLeft: at === 0 ? last : at - 1, ArrowUp: at === 0 ? last : at - 1, Home: 0, End: last }[event.key];
        if (next === undefined) return;
        event.preventDefault();
        buttons.forEach(function (other, index) { other.tabIndex = index === next ? 0 : -1; });
        buttons[next].focus();
      });
    });
  }

  function shownName(key) {
    var span = key.querySelector(naming === 'case' ? '[data-c]' : '[data-w]');
    return span ? span.textContent : key.getAttribute('data-name');
  }

  function show(part) {
    keys.forEach(function (key) { key.setAttribute('aria-pressed', String(key.getAttribute('data-part') === part)); });
    notes.forEach(function (note) { note.classList.toggle('is-on', note.getAttribute('data-part') === part); });
    if (part === null) {
      grid.removeAttribute('data-on');
      kit.say('All 50 parts shown.');
      return;
    }
    grid.setAttribute('data-on', part);
    var key = keys.filter(function (each) { return each.getAttribute('data-part') === part; })[0];
    var count = key.getAttribute('data-n');
    kit.say(naming === 'case' ? shownName(key) + ': the statement of case gives no parts; the scoops are the workshop’s ' + count + ' of 50.' : key.getAttribute('data-name') + ': ' + count + ' of 50 parts.');
  }

  function rename(to) {
    naming = to;
    names.forEach(function (button) { button.setAttribute('aria-pressed', String(button.getAttribute('data-names') === to)); });
    keys.forEach(function (key) {
      key.querySelector('[data-w]').hidden = to === 'case';
      key.querySelector('[data-c]').hidden = to !== 'case';
      key.querySelector('[data-count]').hidden = to === 'case';
    });
    kit.say(to === 'case' ? 'Named as the statement of case names them; it gives no parts.' : 'Named as the family workshop names them, with its parts.');
  }

  roving(keys);
  roving(names);
  keys.forEach(function (key) {
    key.addEventListener('click', function () {
      show(key.getAttribute('aria-pressed') === 'true' ? null : key.getAttribute('data-part'));
    });
  });
  names.forEach(function (button) {
    button.addEventListener('click', function () { rename(button.getAttribute('data-names')); });
  });
});
