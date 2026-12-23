BP.figure('fig-ports', function (fig, kit) {
  'use strict';
  function pick(bar, choose) {
    var list = Array.prototype.slice.call(bar.querySelectorAll('button'));
    function only(target) { list.forEach(function (one) { one.tabIndex = one === target ? 0 : -1; }); }
    only(list.filter(function (one) { return one.getAttribute('aria-pressed') === 'true'; })[0] || list[0]);
    list.forEach(function (one, index) {
      one.addEventListener('click', function () {
        list.forEach(function (other) { other.setAttribute('aria-pressed', String(other === one)); });
        only(one);
        choose(one.getAttribute('data-c'), one.textContent);
      });
      one.addEventListener('keydown', function (event) {
        var step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
        var next = step ? list[(index + step + list.length) % list.length] : event.key === 'Home' ? list[0] : event.key === 'End' ? list[list.length - 1] : null;
        if (!next) return;
        event.preventDefault();
        only(next);
        next.focus();
      });
    });
    bar.hidden = false;
  }
  var stage = fig.querySelector('[data-stage]');
  var bar = fig.querySelector('[role="toolbar"]');
  var cards = Array.prototype.slice.call(fig.querySelectorAll('.stops .card'));
  if (!stage || !bar) return;
  function mark(key) { cards.forEach(function (one) { one.classList.toggle('off', one.getAttribute('data-k') !== key); }); }
  pick(bar, function (key) {
    stage.setAttribute('data-v', key);
    mark(key);
    kit.say({ 1: 'The ships lie off Bharuch.', 2: 'The ships lie off Khambhat.', 3: 'The ships lie off Khambhat.', 4: 'Khambhat’s craftsmen are at Goa.', 5: 'No ships wait.' }[key]);
  });
  mark('3');
});
