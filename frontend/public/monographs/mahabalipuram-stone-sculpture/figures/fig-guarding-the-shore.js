BP.figure('fig-guarding-the-shore', function (fig, kit) {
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
  var targets = fig.querySelectorAll('svg[role="img"], .times');
  var SAID = { tide: 'The tide is in the corridor.', wall: 'A wall, and boulders in front of it.', wave: 'The wave is past the wall and inside the temple.', now: 'Trees and rocks stand between temple and sea.' };
  pick(Array.prototype.slice.call(fig.querySelectorAll('.kv-pick button')), function (value) {
    targets.forEach(function (target) { target.setAttribute('data-v', value); });
    kit.say(SAID[value]);
  });
});
