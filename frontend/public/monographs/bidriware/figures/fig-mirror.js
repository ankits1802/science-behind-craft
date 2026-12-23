BP.figure('fig-mirror', function (fig, kit) {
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
  function plain(cell) {
    var copy = cell.cloneNode(true);
    copy.querySelectorAll('.kcite, [data-fig-ref]').forEach(function (one) { one.remove(); });
    var text = copy.textContent.replace(/\s+/g, ' ').trim();
    return /[.!?]$/.test(text) ? text : text + '.';
  }
  var box = fig.querySelector('.mi-c');
  var rows = Array.prototype.slice.call(fig.querySelectorAll('.mi-t tbody tr'));
  if (!box || !rows.length) return;
  pick(box.querySelector('[role="toolbar"]'), function (choice) {
    var said = '';
    rows.forEach(function (row) {
      var on = choice === 'all' || row.getAttribute('data-r') === choice;
      row.classList.toggle('dim', !on);
      if (on && choice !== 'all') said = row.cells[0].textContent + '. Bidri: ' + plain(row.cells[1]) + ' Nizamabad: ' + plain(row.cells[2]);
    });
    kit.say(said || 'Five differences, and one look.');
  });
  box.hidden = false;
});
