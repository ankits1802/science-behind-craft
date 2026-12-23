BP.figure('fig-deeper-pit', function (fig, kit) {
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
  var drawing = fig.querySelector('svg[role="img"]');
  var SAID = ['One bench down, and the block is close to the crane.', 'Two benches down: more hands, a machine, a longer rope.', 'Used up: a deep pit, and some stone now comes by another road.'];
  pick(Array.prototype.slice.call(fig.querySelectorAll('.kv-pick button')), function (value) {
    drawing.setAttribute('data-v', value);
    kit.say(SAID[Number(value)]);
  });
});
