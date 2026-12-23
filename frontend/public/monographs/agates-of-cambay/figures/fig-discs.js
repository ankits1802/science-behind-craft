BP.figure('fig-discs', function (fig, kit) {
  'use strict';
  function toolbar(name, then) {
    var set = fig.querySelector('[data-seg="' + name + '"]');
    var keys = Array.prototype.slice.call(set.querySelectorAll('button'));
    function pick(key, focus) {
      keys.forEach(function (each) { each.setAttribute('aria-pressed', String(each === key)); each.tabIndex = each === key ? 0 : -1; });
      if (focus) key.focus();
      then(key.getAttribute('data-at'));
    }
    keys.forEach(function (key, at) {
      key.addEventListener('click', function () { pick(key); });
      key.addEventListener('keydown', function (event) {
        var step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
        if (!step) return;
        event.preventDefault();
        pick(keys[(at + step + keys.length) % keys.length], true);
      });
    });
  }

  var plates = Array.prototype.slice.call(fig.querySelectorAll('.plate'));
  var words = {
    all: 'All four plates.',
    copper: 'Copper, for a stone as hard as a cat’s-eye.',
    medium: 'Two and a half parts of emery to one of lac.',
    wood: 'Teak, or another close-grained wood.',
    finest: 'Carnelian dust and lac, half and half.'
  };
  toolbar('job', function (at) {
    plates.forEach(function (plate) {
      var on = plate.classList.contains('p-' + at);
      plate.classList.toggle('on', on);
      plate.classList.toggle('off', at !== 'all' && !on);
    });
    kit.say(words[at]);
  });
});
