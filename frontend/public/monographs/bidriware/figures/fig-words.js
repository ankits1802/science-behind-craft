BP.figure('fig-words', function (fig, kit) {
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
  var box = fig.querySelector('.wo-c');
  var cards = Array.prototype.slice.call(fig.querySelectorAll('.wo-q li'));
  if (!box || !cards.length) return;
  pick(box.querySelector('[role="toolbar"]'), function (choice) {
    var shown = 0;
    cards.forEach(function (one) {
      var on = choice === 'all' || one.getAttribute('data-g') === choice;
      one.classList.toggle('dim', !on);
      shown += on ? 1 : 0;
    });
    kit.say(choice === 'all' ? 'All eight voices.' : (shown === 1 ? 'One of the eight voices speaks' : shown + ' of the eight voices speak') + ' of this.');
  });
  box.hidden = false;
});
