BP.figure('fig-dough-recipes', function (fig, kit) {
  'use strict';
  var sets = Array.prototype.slice.call(fig.querySelectorAll('svg[data-cores]')).map(function (svg) {
    var cores = Array.prototype.slice.call(svg.querySelectorAll('.core'));
    return {
      svg: svg,
      axis: svg.getAttribute('data-cores') === 'y' ? 'translateY' : 'translateX',
      cores: cores,
      slots: cores.map(function (core) { return Number(core.getAttribute('data-at')); }),
      order: cores.map(function (core) { return core.getAttribute('data-core'); })
    };
  });
  var keys = Array.prototype.slice.call(fig.querySelectorAll('.fig-key [data-core]'));
  var notes = Array.prototype.slice.call(fig.querySelectorAll('.cores [data-core]'));
  var compare = fig.querySelector('[data-compare]');
  var chosen = null;

  keys.forEach(function (key, at) {
    key.tabIndex = at === 0 ? 0 : -1;
    key.addEventListener('keydown', function (event) {
      var last = keys.length - 1;
      var next = { ArrowRight: at === last ? 0 : at + 1, ArrowDown: at === last ? 0 : at + 1, ArrowLeft: at === 0 ? last : at - 1, ArrowUp: at === 0 ? last : at - 1, Home: 0, End: last }[event.key];
      if (next === undefined) return;
      event.preventDefault();
      keys.forEach(function (other, index) { other.tabIndex = index === next ? 0 : -1; });
      keys[next].focus();
    });
  });

  function place() {
    var on = compare.getAttribute('aria-pressed') === 'true' && chosen && chosen !== 'workshop';
    sets.forEach(function (set) {
      var sequence = set.order.slice();
      if (on) {
        sequence = set.order.filter(function (key) { return key !== chosen; });
        sequence.splice(sequence.indexOf('workshop'), 0, chosen);
        set.svg.setAttribute('data-compare', '');
      } else set.svg.removeAttribute('data-compare');
      set.cores.forEach(function (core, at) {
        var shift = set.slots[sequence.indexOf(set.order[at])] - set.slots[at];
        core.style.transform = shift ? set.axis + '(' + shift + 'px)' : '';
      });
    });
    return on;
  }

  function say() {
    var key = keys.filter(function (each) { return each.getAttribute('data-core') === chosen; })[0];
    var text = key ? key.getAttribute('data-say') : 'All seven recipes shown.';
    if (place()) text += ' Set beside the family workshop.';
    kit.say(text);
  }

  function choose(core) {
    chosen = core;
    keys.forEach(function (key) { key.setAttribute('aria-pressed', String(key.getAttribute('data-core') === core)); });
    notes.forEach(function (note) { note.classList.toggle('is-on', note.getAttribute('data-core') === core); });
    sets.forEach(function (set) {
      if (core) set.svg.setAttribute('data-on', core); else set.svg.removeAttribute('data-on');
    });
    say();
  }

  keys.forEach(function (key) {
    key.addEventListener('click', function () {
      choose(key.getAttribute('aria-pressed') === 'true' ? null : key.getAttribute('data-core'));
    });
  });
  compare.addEventListener('click', function () {
    var on = compare.getAttribute('aria-pressed') !== 'true';
    compare.setAttribute('aria-pressed', String(on));
    if (on && (!chosen || chosen === 'workshop')) {
      choose('qasim');
      return;
    }
    say();
  });
});
