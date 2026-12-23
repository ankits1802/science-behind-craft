BP.figure('fig-wire', function (fig, kit) {
  'use strict';
  var bar = fig.querySelector('[data-acts]');
  var rows = Array.prototype.slice.call(fig.querySelectorAll('[data-pull]'));
  var holes = Array.prototype.slice.call(fig.querySelectorAll('[data-hole]'));
  var LONG = ['1', '1.6', '2.4', '3.8', '6.0', '9.3', '15', '23', '36'];
  var at = 8;
  function show(next, lit) {
    at = next;
    rows.forEach(function (one) { one.classList.toggle('off', Number(one.getAttribute('data-pull')) > at); });
    holes.forEach(function (one) { one.classList.toggle('on', lit && Number(one.getAttribute('data-hole')) === at); });
  }
  bar.addEventListener('click', function (event) {
    var button = event.target.closest('[data-a]');
    if (!button) return;
    var what = button.getAttribute('data-a');
    if (what === 'all') { show(8, false); kit.say('All eight pulls.'); return; }
    if (what === 'again' || at === 8) { show(0, false); kit.say('One stub of silver.'); if (what === 'again') return; }
    show(at + 1, true);
    kit.say('Hole ' + at + ': the wire is now ' + LONG[at] + ' times as long as the stub.');
  });
  bar.hidden = false;
});
