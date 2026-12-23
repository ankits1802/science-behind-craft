BP.figure('fig-quiz', function (fig, kit) {
  'use strict';
  fig.querySelectorAll('image[data-href]').forEach(function (one) {
    one.setAttribute('href', one.getAttribute('data-href'));
    one.removeAttribute('data-href');
  });
  var items = Array.prototype.slice.call(fig.querySelectorAll('.qz'));
  var tally = fig.querySelector('[data-tally]');
  var first = {};
  function score() {
    var keys = Object.keys(first);
    var right = keys.filter(function (key) { return first[key]; }).length;
    return right + ' right at first look, of ' + keys.length + ' tried.' + (keys.length === items.length ? ' That is all ' + items.length + '.' : '');
  }
  items.forEach(function (item, index) {
    var buttons = Array.prototype.slice.call(item.querySelectorAll('.qz-o button'));
    var right = item.querySelector('[data-ok]');
    function only(target) { buttons.forEach(function (one) { one.tabIndex = one === target ? 0 : -1; }); }
    only(buttons[0]);
    buttons.forEach(function (button, at) {
      button.addEventListener('click', function () {
        buttons.forEach(function (one) { one.setAttribute('aria-pressed', String(one === button)); });
        only(button);
        if (!(index in first)) first[index] = button === right;
        item.classList.add('done');
        item.querySelector('details').open = true;
        tally.hidden = false;
        tally.textContent = score();
        kit.say((button === right ? 'Yes: ' : 'No. It is: ') + right.textContent + '. ' + score());
      });
      button.addEventListener('keydown', function (event) {
        var step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
        var next = step ? buttons[(at + step + buttons.length) % buttons.length] : event.key === 'Home' ? buttons[0] : event.key === 'End' ? buttons[buttons.length - 1] : null;
        if (!next) return;
        event.preventDefault();
        only(next);
        next.focus();
      });
    });
  });
});
