BP.figure('fig-ratha-from-boulder', function (fig, kit) {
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
  var buttons = rove(fig.querySelector('.rb-keys'));
  var pan = fig.querySelector('.rb-pan');
  var picture = pan.querySelector('.ph');
  var marks = Array.prototype.slice.call(pan.querySelectorAll('.pin'));
  var rows = all('.rb-list li');
  var places = { d: 0.09, b: 0.44, a: 0.8, p: 0.88 };
  var shown = '';
  buttons.forEach(function (button) {
    button.addEventListener('click', function () {
      var key = button.getAttribute('data-k');
      shown = shown === key ? '' : key;
      buttons.forEach(function (other) { other.setAttribute('aria-pressed', String(other.getAttribute('data-k') === shown)); });
      marks.forEach(function (mark) { mark.classList.toggle('on', mark.getAttribute('data-k') === shown); });
      rows.forEach(function (row) { row.classList.toggle('on', row.getAttribute('data-k') === shown); });
      if (shown) pan.scrollTo({ left: picture.offsetWidth * places[shown] - pan.clientWidth / 2, behavior: kit.reduced() ? 'auto' : 'smooth' });
      kit.say(shown ? button.textContent + ' ratha is marked in the row.' : 'No ratha is singled out.');
    });
  });
});
