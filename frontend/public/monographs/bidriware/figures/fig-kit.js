BP.figure('fig-kit', function (fig, kit) {
  'use strict';
  var lines = Array.prototype.slice.call(fig.querySelectorAll('.kt-b'));
  var total = fig.querySelector('[data-total]');
  var head = total.previousElementSibling;
  var bar = fig.querySelector('[data-bar]');
  function money(value) { return value % 1 ? value.toFixed(2) : String(value); }
  function count() {
    var low = 0, high = 0, held = 0;
    lines.forEach(function (one) {
      if (one.getAttribute('aria-pressed') !== 'true') return;
      held += 1;
      low += Number(one.getAttribute('data-lo'));
      high += Number(one.getAttribute('data-hi'));
    });
    head.textContent = held === lines.length ? 'All seven lines' : held + ' of seven lines';
    total.textContent = low === high ? 'Rs ' + money(high) : 'Rs ' + money(low) + ' to ' + money(high);
    bar.style.setProperty('--w', (high / 10).toFixed(1) + '%');
  }
  lines.forEach(function (one) {
    one.disabled = false;
    one.addEventListener('click', function () {
      var on = one.getAttribute('aria-pressed') !== 'true';
      one.setAttribute('aria-pressed', String(on));
      count();
      kit.say(one.querySelector('.kt-n').textContent + (on ? ' in the basket. ' : ' left out. ') + total.textContent + '.');
    });
  });
});
