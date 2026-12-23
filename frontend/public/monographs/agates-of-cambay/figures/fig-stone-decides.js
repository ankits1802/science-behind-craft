BP.figure('fig-stone-decides', function (fig, kit) {
  'use strict';
  var stage = fig.querySelector('[data-stage]');
  var buttons = Array.prototype.slice.call(fig.querySelectorAll('.picks button'));
  if (!stage || !buttons.length) return;
  var SAID = {
    "all": "Read it like a map. To our eye every line here is in the stone, and the cutter chose only where to cut.",
    "band": "The pale band. It leaves the rim on the left, sweeps down the side and climbs to the rim again.",
    "eye": "The rings. Closed rings sit one inside another just under the rim, half swallowed by the pale band.",
    "inside": "The inside. The gold and brown bands show inside the bowl as well.",
    "foot": "The foot. The brown goes on down into the foot."
  };
  function hold(index) {
    buttons.forEach(function (button, place) {
      button.setAttribute('aria-pressed', String(place === index));
      button.tabIndex = place === index ? 0 : -1;
    });
  }
  buttons.forEach(function (button, index) {
    button.addEventListener('click', function () {
      hold(index);
      stage.setAttribute('data-v', button.dataset.v);
      kit.say(SAID[button.dataset.v]);
    });
    button.addEventListener('keydown', function (event) {
      var step = event.key === 'ArrowRight' || event.key === 'ArrowDown' ? 1 : event.key === 'ArrowLeft' || event.key === 'ArrowUp' ? -1 : 0;
      if (!step) return;
      event.preventDefault();
      buttons[(index + step + buttons.length) % buttons.length].focus();
    });
  });
});
