BP.figure('fig-not-agate', function (fig, kit) {
  'use strict';
  var stage = fig.querySelector('[data-stage]');
  var buttons = Array.prototype.slice.call(fig.querySelectorAll('.picks button'));
  if (!stage || !buttons.length) return;
  var SAID = {
    "agate": "A stone. Most of the seventeen pieces are agate, says the museum.",
    "bloodstone": "A stone, and one of the kinds in the photograph.",
    "palm": "Wood once, stone now: one of the kinds in the photograph.",
    "labradorite": "A stone, and one of the kinds in the photograph.",
    "quartz": "A stone, and one of the kinds in the photograph.",
    "jadeite": "A stone, and one of the kinds in the photograph.",
    "lapis": "A stone. Possehl found it in use at Khambhat, from Badakhshan.",
    "rose": "A stone. Possehl found it in use at Khambhat, from Tamil Nadu.",
    "fuchsite": "A stone. Possehl found it in use at Khambhat, from Karnataka.",
    "blue": "Yes, this is the one. It was a composition from China that looked like blue glass."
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
