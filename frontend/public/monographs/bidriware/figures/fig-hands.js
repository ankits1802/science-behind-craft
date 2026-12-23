BP.figure('fig-hands', function (fig, kit) {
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
  var box = fig.querySelector('.ha-k');
  var crowd = fig.querySelector('.ha-p');
  if (!box || !crowd) return;
  var says = { all: 'Ninety-six people worked in bidri at Bidar.', w: 'Two of the 96 were women.', k: 'Eleven of the 96 were boys.', d: 'Eight of the 96 were neither Muslim nor counted as boys: seven Medars and one Bestha.' };
  pick(box.querySelector('[role="toolbar"]'), function (choice) {
    crowd.querySelectorAll('.pp').forEach(function (one) {
      var on = choice === 'all' || one.classList.contains(choice) || (choice === 'd' && one.classList.contains('b'));
      one.classList.toggle('dim', !on);
    });
    kit.say(says[choice]);
  });
  box.hidden = false;
});
