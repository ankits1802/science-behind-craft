BP.figure('fig-grains', function (fig, kit) {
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
  var rings = fig.querySelector('.rings');
  var SAID = { hornblende: 'Hornblende: the two top photographs.', plagioclase: 'Plagioclase: the two middle photographs, striped in the left one.', orthoclase: 'Orthoclase: the middle right and both bottom photographs.', quartz: 'Quartz: the two bottom photographs.' };
  pick(Array.prototype.slice.call(fig.querySelectorAll('.kv-pick button')), function (value) {
    rings.setAttribute('data-v', value);
    kit.say(SAID[value]);
  });
});
