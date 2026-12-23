BP.figure('fig-diamond-kit', function (fig, kit) {
  'use strict';
  function all(selector) { return Array.prototype.slice.call(fig.querySelectorAll(selector)); }
  function rove(bar) {
    var buttons = Array.prototype.slice.call(bar.querySelectorAll('button'));
    function hold(target) { buttons.forEach(function (button) { button.tabIndex = button === target ? 0 : -1; }); }
    bar.addEventListener('focusin', function (event) { if (buttons.indexOf(event.target) >= 0) hold(event.target); });
    bar.addEventListener('keydown', function (event) {
      var at = buttons.indexOf(document.activeElement);
      var step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
      if (at < 0 || !step) return;
      event.preventDefault();
      buttons[(at + step + buttons.length) % buttons.length].focus();
    });
    hold(buttons[0]);
    bar.hidden = false;
    return buttons;
  }
  var buttons = rove(fig.querySelector('.dk-keys'));
  var items = all('.dk-bench > li');
  var shown = '';
  buttons.forEach(function (button) {
    button.addEventListener('click', function () {
      var key = button.getAttribute('data-k');
      shown = shown === key ? '' : key;
      buttons.forEach(function (other) { other.setAttribute('aria-pressed', String(other.getAttribute('data-k') === shown)); });
      items.forEach(function (item) {
        item.classList.toggle('on', item.getAttribute('data-k') === shown);
        item.classList.toggle('down', Boolean(shown) && item.getAttribute('data-k') !== shown);
      });
      kit.say(!shown ? 'The whole bench.' : shown === 'hand' ? 'The bench is bare: the last work is done by hand.' : button.textContent + ': ' + items.filter(function (item) { return item.classList.contains('on'); }).length + ' on the bench.');
    });
  });
});
