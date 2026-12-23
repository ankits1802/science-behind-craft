BP.figure('fig-road', function (fig, kit) {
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

  var rows = Array.prototype.slice.call(fig.querySelectorAll('.rl > li'));
  var words = { all: ' tellings.', w: ' of ten start in the West.', b: ' of ten pass through Bijapur, or begin there.', h: ' of ten begin in India.' };
  pick(fig.querySelector('.kv-pick'), function (key) {
    var held = 0;
    rows.forEach(function (row) {
      var on = key === 'all' || row.getAttribute('data-k').indexOf(key) >= 0;
      row.classList.toggle('off', !on);
      if (on) held += 1;
    });
    kit.say(held + words[key]);
  });
});
