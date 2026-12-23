BP.figure('fig-cannon', function (fig, kit) {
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

  var heads = Array.prototype.slice.call(fig.querySelectorAll('[data-head]'));
  var words = { small: 'A small head opens the hole.', two: 'Two diamonds widen it.', twelve: 'Twelve in a circle cut the mouth to its full width.' };
  toolbar('head', function (at) {
    heads.forEach(function (head) { head.toggleAttribute('hidden', head.getAttribute('data-head') !== at); });
    kit.say(words[at]);
  });
});
