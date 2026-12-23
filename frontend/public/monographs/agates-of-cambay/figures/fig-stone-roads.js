BP.figure('fig-stone-roads', function (fig, kit) {
  'use strict';
  var stage = fig.querySelector('[data-stage]');
  var buttons = Array.prototype.slice.call(fig.querySelectorAll('.picks button'));
  if (!stage || !buttons.length) return;
  var SAID = {
    "all": "Six strings, one knot.",
    "ra": "Ratanpur: carnelian.",
    "ta": "Tankara: bloodstone.",
    "li": "The Little Rann: Mardak Beyt.",
    "ka": "Kapadvanj: pictures in stone.",
    "ma": "Central Maharashtra.",
    "so": "Central and South India."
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
