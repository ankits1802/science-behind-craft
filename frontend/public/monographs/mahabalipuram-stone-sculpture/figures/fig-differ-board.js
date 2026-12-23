BP.figure('fig-differ-board', function (fig, kit) {
  'use strict';
  function pick(bar, choose) {
    var buttons = Array.prototype.slice.call(bar.querySelectorAll('button'));
    function set(index) {
      buttons.forEach(function (button, place) {
        button.setAttribute('aria-pressed', String(place === index));
        button.tabIndex = place === index ? 0 : -1;
      });
    }
    buttons.forEach(function (button, index) {
      button.addEventListener('click', function () { set(index); choose(button.dataset.v, button); });
      button.addEventListener('keydown', function (event) {
        var step = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0;
        if (!step) return;
        event.preventDefault();
        buttons[(index + step + buttons.length) % buttons.length].focus();
      });
    });
    return set;
  }
  var cards = Array.prototype.slice.call(fig.querySelectorAll('.sd'));
  pick(fig.querySelector('.sd-keys'), function (value, button) {
    var shown = 0;
    cards.forEach(function (card) {
      var on = value === 'all' || card.dataset.group === value;
      card.hidden = !on;
      if (on) shown += 1;
    });
    kit.say(shown + ' disputes shown: ' + button.textContent.replace(/ \d+$/, '').toLowerCase() + '.');
  });
});
