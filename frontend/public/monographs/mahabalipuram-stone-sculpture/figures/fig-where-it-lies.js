BP.figure('fig-where-it-lies', function (fig, kit) {
  'use strict';
  var buttons = Array.prototype.slice.call(fig.querySelectorAll('.kv-pick button'));
  var blocks = Array.prototype.slice.call(fig.querySelectorAll('.wk li'));
  var SAID = {
    god: 'Two speakers send the female stone to the gods.',
    bell: 'The carver at the meeting hears the bell in the female stone; the old text gives it to the masculine.',
    waste: 'One carver calls a third kind waste.'
  };
  var shown = '';
  function hold(target) { buttons.forEach(function (button) { button.tabIndex = button === target ? 0 : -1; }); }
  buttons.forEach(function (button, index) {
    button.addEventListener('focus', function () { hold(button); });
    button.addEventListener('click', function () {
      shown = shown === button.dataset.v ? '' : button.dataset.v;
      buttons.forEach(function (other) { other.setAttribute('aria-pressed', String(other.dataset.v === shown)); });
      blocks.forEach(function (block) { block.classList.toggle('on', Boolean(shown) && (block.dataset.k || '').split(' ').indexOf(shown) >= 0); });
      kit.say(shown ? SAID[shown] : 'All four speakers, none picked out.');
    });
    button.addEventListener('keydown', function (event) {
      var step = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0;
      if (!step) return;
      event.preventDefault();
      buttons[(index + step + buttons.length) % buttons.length].focus();
    });
  });
});
