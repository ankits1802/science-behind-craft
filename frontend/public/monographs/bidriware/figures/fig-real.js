BP.figure('fig-real', function (fig, kit) {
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
  var box = fig.querySelector('.re-c');
  if (!box) return;
  var says = { 0: 'Three things to look at on one bowl.', 1: 'Look along the edge of one petal. It should be sharp all the way round.', 2: 'Look at the slanted lines from the side. The silver should lie level with the black.', 3: 'Look at the plain ground. The black should be even from edge to edge.' };
  pick(box.querySelector('[role="toolbar"]'), function (choice) {
    fig.querySelectorAll('.q').forEach(function (one) { one.style.opacity = choice === '0' || one.classList.contains('q' + choice) ? 1 : 0.12; });
    kit.say(says[choice]);
  });
  box.hidden = false;
});
