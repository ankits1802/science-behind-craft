BP.figure('fig-check', function (fig, kit) {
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
  var items = Array.prototype.slice.call(fig.querySelectorAll('.qz'));
  var tally = fig.querySelector('[data-tally]');
  if (!tally || !items.length) return;
  var first = {};
  function score() {
    var keys = Object.keys(first);
    var right = keys.filter(function (key) { return first[key]; }).length;
    return right + ' right at the first try, of ' + keys.length + (keys.length === items.length ? '. That is all of them.' : ' answered.');
  }
  items.forEach(function (item, index) {
    var bar = item.querySelector('[role="toolbar"]');
    var answer = item.querySelector('[data-ok]');
    pick(bar, function (key, name) {
      var right = answer.getAttribute('aria-pressed') === 'true';
      if (!(index in first)) first[index] = right;
      item.classList.add('done');
      item.querySelector('details').open = true;
      tally.hidden = false;
      tally.textContent = score();
      kit.say((right ? 'Yes: ' : 'No. It is: ') + answer.textContent + '. ' + score());
    });
  });
});
