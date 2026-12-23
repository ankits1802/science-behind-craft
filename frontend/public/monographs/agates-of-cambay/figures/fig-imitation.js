BP.figure('fig-imitation', function (fig, kit) {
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
  var hits = Array.prototype.slice.call(fig.querySelectorAll('.hit'));
  var ask = fig.querySelector('[data-ask]');
  var again = fig.querySelector('[data-again]');
  var holder = fig.querySelector('.ph');
  if (hits.length !== 6 || !ask || !again || !holder) return;
  var chosen = [];
  function start() {
    chosen = [];
    holder.classList.add('cov');
    again.hidden = true;
    hits.forEach(function (one) { one.disabled = false; one.setAttribute('aria-pressed', 'false'); });
  }
  hits.forEach(function (one) {
    one.addEventListener('click', function () {
      if (!holder.classList.contains('cov')) return;
      var at = chosen.indexOf(one);
      if (at >= 0) chosen.splice(at, 1);
      else chosen.push(one);
      one.setAttribute('aria-pressed', String(at < 0));
      if (chosen.length < 2) { kit.say(chosen.length + ' of 2 chosen.'); return; }
      var right = chosen.filter(function (each) { return each.getAttribute('data-r') === 'stone'; }).length;
      holder.classList.remove('cov');
      again.hidden = false;
      kit.say((right === 2 ? 'Both right. ' : right === 1 ? 'One right. ' : 'Both were clay. ') + 'The stones are 5 and 6, at the bottom: glossy, and broken with a clean edge.');
    });
  });
  again.addEventListener('click', function () { start(); hits[0].focus(); kit.say('Two of these six are carnelian.'); });
  ask.hidden = false;
  start();
});
