BP.figure('fig-gi', function (fig, kit) {
  'use strict';
  var box = fig.querySelector('.ctl');
  var range = fig.querySelector('input[type="range"]');
  var out = fig.querySelector('[data-out]');
  var lines = Array.prototype.slice.call(fig.querySelectorAll('[data-line]'));
  if (!box || !range || !out || lines.length !== 2) return;
  var names = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var start = Date.UTC(2007, 0, 1);
  var whole = Date.UTC(2028, 0, 1) - start;
  function name(when) {
    if (when < Date.UTC(2007, 6, 5)) return 'the name is not yet filed';
    if (when < Date.UTC(2008, 6, 10)) return 'the name is filed and waiting';
    return when <= Date.UTC(2027, 6, 4) ? 'the name is registered' : 'the name is past the date its record gives';
  }
  function logo(when) {
    if (when < Date.UTC(2015, 0, 8)) return 'no logo is filed';
    if (when < Date.UTC(2016, 2, 31)) return 'the logo is filed and waiting';
    return when <= Date.UTC(2025, 0, 7) ? 'the logo is registered' : 'the logo is past the date its record gives';
  }
  function move() {
    var value = Number(range.value);
    var year = 2007 + Math.floor(value / 12);
    var when = Date.UTC(year, value % 12, 15);
    var share = (when - start) / whole;
    lines.forEach(function (one) {
      var wide = one.getAttribute('data-line') === 'w';
      one.setAttribute('transform', 'translate(' + ((wide ? 20 : 14) + share * (wide ? 950 : 300)).toFixed(1) + ' 0)');
    });
    out.textContent = names[value % 12] + ' ' + year + ': ' + name(when) + ', and ' + logo(when) + '.';
    range.setAttribute('aria-valuetext', names[value % 12] + ' ' + year);
  }
  range.setAttribute('aria-valuetext', 'December 2026');
  range.addEventListener('input', move);
  box.hidden = false;
});
