BP.figure('fig-palette-elements', function (fig, kit) {
  'use strict';
  var tables = Array.prototype.slice.call(fig.querySelectorAll('[data-pt]'));
  var keys = Array.prototype.slice.call(fig.querySelectorAll('[data-roles] button'));
  var SAID = {
    all: 'All thirteen elements shown.',
    colour: 'Colour: cobalt, copper, chromium, manganese, iron and cadmium.',
    glaze: 'Glaze: lead, boron, zinc and potassium, and mercury where sindhur is read as vermilion.',
    body: 'Body: silicon and sodium.'
  };

  function show(role) {
    keys.forEach(function (key) { key.setAttribute('aria-pressed', String(key.getAttribute('data-role') === role)); });
    tables.forEach(function (table) {
      if (role === 'all') table.removeAttribute('data-on');
      else table.setAttribute('data-on', role);
    });
    kit.say(SAID[role]);
  }

  keys.forEach(function (key, at) {
    key.tabIndex = key.getAttribute('aria-pressed') === 'true' ? 0 : -1;
    key.addEventListener('click', function () { show(key.getAttribute('data-role')); });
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
