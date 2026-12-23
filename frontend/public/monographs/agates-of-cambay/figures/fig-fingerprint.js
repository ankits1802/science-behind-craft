BP.figure('fig-fingerprint', function (fig, kit) {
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
  var ask = fig.querySelector('.ask');
  var answer = fig.querySelector('[data-ans]');
  if (!bar || !ask || !answer) return;
  var lines = {
    near: 'Most readers would say so by now. The chemistry says very little of it came from there.',
    'else': 'Yes. Most of it was like Gujarat’s stone, and very little like Ratanpur’s.',
    away: 'No. Most of it was like Gujarat’s stone, though very little like Ratanpur’s.'
  };
  answer.hidden = true;
  ask.hidden = false;
  pick(bar, function (key) {
    answer.hidden = false;
    kit.say(lines[key]);
  });
});
