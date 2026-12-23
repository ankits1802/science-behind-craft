BP.figure('fig-xrays', function (fig, kit) {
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

  var values = { sil: [32, 8, 0], tb: [37, 20, 4], both: [20, 4, 0] };
  var names = { sil: 'Silicosis', tb: 'Tuberculosis', both: 'Silicosis with tuberculosis' };
  var dots = Array.prototype.slice.call(fig.querySelectorAll('.pd'));
  toolbar('ill', function (at) {
    var now = values[at];
    dots.forEach(function (dot) { dot.classList.toggle('on', Number(dot.getAttribute('data-n')) < now[Number(dot.getAttribute('data-k'))]); });
    fig.querySelectorAll('[data-v]').forEach(function (word) { word.textContent = now[Number(word.getAttribute('data-v'))]; });
    kit.say(names[at] + ': ' + now[0] + ' in a hundred grinders, ' + now[1] + ' of the others, ' + now[2] + ' in the far villages.');
  });
});
