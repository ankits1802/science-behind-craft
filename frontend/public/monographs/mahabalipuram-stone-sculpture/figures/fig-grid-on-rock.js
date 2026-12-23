BP.figure('fig-grid-on-rock', function (fig, kit) {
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
  var buttons = rove(fig.querySelector('.gr-keys'));
  var marks = all('.mk[data-k]');
  var rows = all('.gr-steps li');
  var shown = '';
  var words = { 1: 'The groove: ringed on the boulder.', 2: 'The squares: two of them are ringed on the boulder.', 3: 'The blow: no square on this boulder has clearly been struck off yet.', 4: 'The new face: this boulder never got so far.' };
  buttons.forEach(function (button) {
    button.addEventListener('click', function () {
      var key = button.getAttribute('data-k');
      shown = shown === key ? '' : key;
      buttons.forEach(function (other) { other.setAttribute('aria-pressed', String(other.getAttribute('data-k') === shown)); });
      marks.forEach(function (mark) { mark.classList.toggle('quiet', Boolean(shown) && mark.getAttribute('data-k') !== shown); });
      rows.forEach(function (row) { row.classList.toggle('on', row.getAttribute('data-k') === shown); });
      kit.say(shown ? words[shown] : 'All marks are on again.');
    });
  });
});
