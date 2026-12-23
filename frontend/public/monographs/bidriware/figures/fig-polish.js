BP.figure('fig-polish', function (fig, kit) {
  'use strict';
  function pick(bar, choose) {
    var list = Array.prototype.slice.call(bar.querySelectorAll('button'));
    function only(target) { list.forEach(function (one) { one.tabIndex = one === target ? 0 : -1; }); }
    function press(key) {
      list.forEach(function (one) { one.setAttribute('aria-pressed', String(one.getAttribute('data-c') === key)); });
      only(list.filter(function (one) { return one.getAttribute('data-c') === key; })[0] || list[0]);
    }
    only(list.filter(function (one) { return one.getAttribute('aria-pressed') === 'true'; })[0] || list[0]);
    list.forEach(function (one, index) {
      one.addEventListener('click', function () { press(one.getAttribute('data-c')); choose(one.getAttribute('data-c')); });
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
    return press;
  }

  var rows = Array.prototype.slice.call(fig.querySelectorAll('.po > li'));
  pick(fig.querySelector('.kv-pick'), function (key) {
    var shown = [];
    rows.forEach(function (row) {
      var on = key === 'all' || row.getAttribute('data-k') === key;
      row.classList.toggle('off', !on);
      if (on) shown.push(row.querySelector('.po-h').textContent);
    });
    kit.say(shown.join('. ') + '.');
  });
});
