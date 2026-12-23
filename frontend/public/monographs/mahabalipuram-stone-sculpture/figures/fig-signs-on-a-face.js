BP.figure('fig-signs-on-a-face', function (fig, kit) {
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
  var buttons = rove(fig.querySelector('.sf-keys'));
  var marks = all('.mk[data-k]');
  var pins = all('#pic-goddess-face .pin');
  var rows = all('.sf-list li');
  var shown = '';
  buttons.forEach(function (button) {
    button.addEventListener('click', function () {
      var key = button.getAttribute('data-k');
      shown = shown === key ? '' : key;
      buttons.forEach(function (other) { other.setAttribute('aria-pressed', String(other.getAttribute('data-k') === shown)); });
      marks.forEach(function (mark) { mark.classList.toggle('quiet', mark.getAttribute('data-k') !== shown); });
      pins.forEach(function (pin) { pin.classList.toggle('quiet', Boolean(shown)); });
      rows.forEach(function (row) { row.classList.toggle('on', row.getAttribute('data-k') === shown); });
      var row = rows.filter(function (item) { return item.getAttribute('data-k') === shown; })[0];
      kit.say(row ? row.querySelector('span').textContent : 'All six signs are numbered.');
    });
  });
});
