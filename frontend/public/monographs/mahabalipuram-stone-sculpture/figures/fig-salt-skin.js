BP.figure('fig-salt-skin', function (fig, kit) {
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
  var targets = fig.querySelectorAll('svg[role="img"]');
  var SAID = { spray: 'Wet: the water lies on the surface.', dry: 'Dry: the salt stays in the skin.' };
  pick(Array.prototype.slice.call(fig.querySelectorAll('.kv-pick button')), function (value) {
    targets.forEach(function (target) { target.setAttribute('data-v', value); });
    kit.say(SAID[value]);
  });
});
