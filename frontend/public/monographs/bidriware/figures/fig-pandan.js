BP.figure('fig-pandan', function (fig, kit) {
  'use strict';
  function pick(bar, choose) {
    var list = Array.prototype.slice.call(bar.querySelectorAll('button'));
    function focusable(target) { list.forEach(function (one) { one.tabIndex = one === target ? 0 : -1; }); }
    function press(key) {
      list.forEach(function (one) { one.setAttribute('aria-pressed', String(one.getAttribute('data-c') === key)); });
      focusable(list.filter(function (one) { return one.getAttribute('data-c') === key; })[0] || list[0]);
    }
    focusable(list.filter(function (one) { return one.getAttribute('aria-pressed') === 'true'; })[0] || list[0]);
    list.forEach(function (one, index) {
      one.addEventListener('click', function () { press(one.getAttribute('data-c')); choose(one.getAttribute('data-c')); });
      one.addEventListener('keydown', function (event) {
        var step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
        var next = step ? list[(index + step + list.length) % list.length] : event.key === 'Home' ? list[0] : event.key === 'End' ? list[list.length - 1] : null;
        if (!next) return;
        event.preventDefault();
        focusable(next);
        next.focus();
      });
    });
    bar.hidden = false;
    return press;
  }
  var box = fig.querySelector('.kv-bar, [role="toolbar"]');
  var photo = fig.querySelector('.pn-a .ph');
  if (!box || !photo) return;
  var SAID = { all: 'The box as photographed.', silver: 'Lit in gold: the silver.', black: 'Lit in gold: the black skin, in the outlines, the leaf bands and the ribs.' };
  pick(box, function (choice) {
    photo.querySelectorAll('image[data-href]').forEach(function (one) { one.setAttribute('href', one.getAttribute('data-href')); one.removeAttribute('data-href'); });
    photo.setAttribute('data-light', choice); kit.say(SAID[choice]);
  });
});
