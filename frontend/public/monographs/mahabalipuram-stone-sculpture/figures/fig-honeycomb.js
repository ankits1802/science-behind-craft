BP.figure('fig-honeycomb', function (fig, kit) {
  'use strict';
  function pick(buttons, choose) {
    buttons.forEach(function (button, index) {
      button.addEventListener('click', function () { set(index); choose(button.dataset.v, true); });
      button.addEventListener('keydown', function (event) {
        var step = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0;
        if (!step) return;
        event.preventDefault();
        buttons[(index + step + buttons.length) % buttons.length].focus();
      });
    });
    function set(index) {
      buttons.forEach(function (button, place) {
        button.setAttribute('aria-pressed', String(place === index));
        button.tabIndex = place === index ? 0 : -1;
      });
    }
    return set;
  }
  var targets = fig.querySelectorAll('.pair svg[role="img"], .sides');
  var SAID = { east: 'The wall that faces the sea.', north: 'The north wall.', west: 'The wall that faces inland.', south: 'The south wall, the one in the photograph.' };
  pick(Array.prototype.slice.call(fig.querySelectorAll('.kv-pick button')), function (value) {
    targets.forEach(function (target) { target.setAttribute('data-v', value); });
    kit.say(SAID[value]);
  });
});
