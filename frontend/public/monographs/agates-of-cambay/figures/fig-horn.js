BP.figure('fig-horn', function (fig, kit) {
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

  var button = fig.querySelector('[data-act="bend"]');
  var handles = fig.querySelectorAll('.handle');
  var bent = false;
  button.addEventListener('click', function () {
    bent = !bent;
    button.setAttribute('aria-pressed', String(bent));
    handles.forEach(function (handle) { handle.setAttribute('transform', bent ? 'skewY(8)' : ''); });
    kit.say(bent ? 'The handle is thin and gives.' : 'The handle is straight again.');
  });
  toolbar('horn', function (at) {
    fig.classList.toggle('is-cow', at === 'cow');
    kit.say(at === 'cow' ? 'Refused: Possehl was told that cow horn was completely unsuitable. No reason was printed.' : 'Buffalo horn, the head they used.');
  });
});
