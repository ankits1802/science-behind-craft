BP.figure('fig-how-many', function (fig, kit) {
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

  var groups = Array.prototype.slice.call(fig.querySelectorAll('.grp'));
  var words = {
    all: 'Three pairs of strings, three units.',
    fam: 'The 1961 monograph counted 446 families, and took the 600 of 1878 from the Gazetteer.',
    deal: 'The Gazetteer printed in 1880 took the dealers from returns: a hundred, then fifty.',
    ppl: 'The 1961 monograph counted 2,903 people depending on the trade: 739 workers, men and women, and 134 children on top.'
  };
  toolbar('who', function (at) {
    groups.forEach(function (group) { group.classList.toggle('dim', at !== 'all' && !group.classList.contains('g-' + at)); });
    kit.say(words[at]);
  });
});
