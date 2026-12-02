BP.figure('fig-markets-named', function (fig, kit) {
  'use strict';
  var grid = fig.querySelector('svg[data-cols]');
  var keys = Array.prototype.slice.call(fig.querySelectorAll('.fig-key [data-col]'));
  var notes = Array.prototype.slice.call(fig.querySelectorAll('.col-notes [data-col]'));
  var said = {
    cbse: '1, the CBSE manual’s major importers: USA, UK, France, UAE, Australia, Japan, Singapore and Norway.',
    pv: '2, Passion Vista on Neerja International: France, the UK, the USA, Japan and more.',
    pr: '3, the Prajapatis’ products: the US, the UK, the Netherlands, Dubai and Canada.',
    ord: '4, the 2021 order of 45,000 pieces, sold by a Jaipur export house: the US and the UK.'
  };

  function show(col) {
    keys.forEach(function (key) { key.setAttribute('aria-pressed', String(key.getAttribute('data-col') === col)); });
    notes.forEach(function (note) { note.classList.toggle('is-on', note.getAttribute('data-col') === col); });
    if (col === null) {
      grid.removeAttribute('data-on');
      kit.say('All four lists shown.');
      return;
    }
    grid.setAttribute('data-on', col);
    kit.say(said[col]);
  }

  keys.forEach(function (key, at) {
    key.tabIndex = at === 0 ? 0 : -1;
    key.addEventListener('click', function () {
      show(key.getAttribute('aria-pressed') === 'true' ? null : key.getAttribute('data-col'));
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
