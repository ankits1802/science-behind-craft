BP.figure('fig-first-record', function (fig, kit) {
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
  if (!stage || !bar) return;
  pick(bar, function (key) {
    stage.setAttribute('data-v', key);
    kit.say({ all: 'Region and town together.', r: 'The region only: two claims, the older from the third millennium BC.', t: 'The town only: three claims count in thousands of years, two in centuries.' }[key]);
  });
});
