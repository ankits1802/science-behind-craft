BP.figure('fig-pir', function (fig, kit) {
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
  var cards = Array.prototype.slice.call(fig.querySelectorAll('.card'));
  if (!stage || !bar) return;
  pick(bar, function (key, name) {
    stage.querySelectorAll('[data-k]').forEach(function (one) { one.classList.toggle('dim', key !== 'all' && one.getAttribute('data-k') !== key); });
    var told = cards.filter(function (one) {
      var on = key === 'all' || one.getAttribute('data-k') === key;
      one.classList.toggle('off', !on);
      return on;
    });
    kit.say(key === 'all' ? 'All nine tellers.' : key === 'none' ? 'Five tellers give no date, so no lamp is lit for them.' : name + ': one lamp lit.');
  });
});
