BP.figure('fig-makers-count', function (fig, kit) {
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
  var box = fig.querySelector('.mc-c');
  var list = fig.querySelector('.mc');
  if (!box || !list) return;
  pick(box.querySelector('[role="toolbar"]'), function (choice) {
    Array.prototype.slice.call(list.children).sort(function (a, b) {
      return choice === 'y' ? Number(a.getAttribute('data-y')) - Number(b.getAttribute('data-y')) : Number(b.getAttribute('data-n')) - Number(a.getAttribute('data-n'));
    }).forEach(function (one) { list.appendChild(one); });
    kit.say(choice === 'y' ? 'From the oldest count to the newest.' : 'From the most to the fewest. The years no longer run in order: who is counted matters more than when.');
  });
  box.hidden = false;
});
