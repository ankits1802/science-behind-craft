BP.figure('fig-societies', function (fig, kit) {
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
  var box = fig.querySelector('.so-c');
  var rows = fig.querySelectorAll('.fig-table tbody tr');
  if (!box || !rows.length) return;
  function cells(year) {
    var row = Array.prototype.filter.call(rows, function (one) { return one.cells[0].textContent.replace('\u2013', '-') === year; })[0];
    return Array.prototype.map.call(row.cells, function (cell) { return cell.textContent; });
  }
  function choose(year) {
    fig.querySelectorAll('.yr').forEach(function (one) { one.classList.toggle('on', one.getAttribute('data-y') === year); });
    var c = cells(year);
    kit.say(c[0] + '. ' + (c[1].length > 1 ? 'Mumtaz made Rs ' + c[1] + ' and sold Rs ' + c[2] + '. ' : 'No figure for Mumtaz. ') + 'Gulisthan made Rs ' + c[3] + ' and sold Rs ' + c[4] + '.');
  }
  var press = pick(box.querySelector('[role="toolbar"]'), choose);
  fig.querySelectorAll('.yr').forEach(function (one) {
    one.addEventListener('click', function () { press(one.getAttribute('data-y')); choose(one.getAttribute('data-y')); });
  });
  box.hidden = false;
});
