BP.figure('fig-old-baths', function (fig, kit) {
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

  var rows = Array.prototype.slice.call(fig.querySelectorAll('tbody tr[data-v]'));
  var cells = Array.prototype.slice.call(fig.querySelectorAll('[data-c]')).filter(function (one) { return one.tagName !== 'BUTTON'; });
  pick(fig.querySelector('.kv-pick'), function (key) {
    var pair = key === 'all' ? null : key.split('-');
    cells.forEach(function (cell) { cell.classList.toggle('off', !!pair && pair.indexOf(cell.getAttribute('data-c')) < 0); });
    var same = [];
    rows.forEach(function (row) {
      var held = row.getAttribute('data-v');
      var both = !!pair && held[pair[0]] !== '0' && held[pair[1]] !== '0';
      row.classList.toggle('both', both);
      if (both) same.push(row.querySelector('th').textContent);
    });
    kit.say(!pair ? 'All four accounts.' : same.length ? 'Both name ' + same.join(', ') + '.' : 'They name nothing in common.');
  });
});
