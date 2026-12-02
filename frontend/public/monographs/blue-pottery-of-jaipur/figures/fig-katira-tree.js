BP.figure('fig-katira-tree', function (fig, kit) {
  'use strict';
  var drawing = fig.querySelector('.fig-body svg');
  var keys = Array.prototype.slice.call(fig.querySelectorAll('.fig-key button[data-k]'));
  var said = {
    banyan: 'Banyan tree gum: the baseline study’s gloss of katira.',
    cochlo: 'Cochlospermum religiosum: botanists’ source of gum katira, from the stem bark.',
    karaya: 'Karaya gum: from Sterculia urens or Cochlospermum gossypium; its synonyms include Katilo.',
    traga: 'Tragacanth: from Astragalus species; called gond katira in Indian cuisine, and listed apart from katira gond by Gaatha.'
  };

  function show(key) {
    keys.forEach(function (button) { button.setAttribute('aria-pressed', String(button.getAttribute('data-k') === key)); });
    if (key === null) {
      drawing.removeAttribute('data-on');
      kit.say('All four readings shown.');
      return;
    }
    drawing.setAttribute('data-on', key);
    kit.say(said[key]);
  }

  function focusKey(at) {
    keys.forEach(function (button, index) { button.tabIndex = index === at ? 0 : -1; });
    keys[at].focus();
  }

  keys.forEach(function (button, at) {
    button.addEventListener('click', function () {
      show(button.getAttribute('aria-pressed') === 'true' ? null : button.getAttribute('data-k'));
    });
    button.addEventListener('keydown', function (event) {
      var last = keys.length - 1;
      var next = { ArrowRight: at === last ? 0 : at + 1, ArrowDown: at === last ? 0 : at + 1, ArrowLeft: at === 0 ? last : at - 1, ArrowUp: at === 0 ? last : at - 1, Home: 0, End: last }[event.key];
      if (next === undefined) return;
      event.preventDefault();
      focusKey(next);
    });
  });
});
