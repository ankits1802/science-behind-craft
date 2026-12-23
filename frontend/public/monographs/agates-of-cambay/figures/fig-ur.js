BP.figure('fig-ur', function (fig, kit) {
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
  var bar = fig.querySelector('[role="toolbar"]');
  var picture = fig.querySelector('#pic-ur img');
  if (!bar || !picture) return;
  var beads = [null, ['53% 15%', 'orange-red, and lighter at its ends'], ['50% 26%', 'bright orange-red'], ['53% 42%', 'dark red'], ['53% 56%', 'dark red, evenly coloured'], ['54% 69%', 'the palest of the six'], ['55% 80%', 'orange']];
  pick(bar, function (key, name) {
    var bead = beads[Number(key)];
    picture.style.transformOrigin = bead ? bead[0] : '';
    picture.style.transform = bead ? 'scale(2)' : '';
    kit.say(bead ? name + ', from the top: ' + bead[1] + '.' : 'All six beads.');
  });
});
