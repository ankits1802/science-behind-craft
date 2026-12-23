BP.figure('fig-thin-cup', function (fig, kit) {
  'use strict';
  var stage = fig.querySelector('[data-stage]');
  var slider = fig.querySelector('.fit input');
  if (!stage || !slider) return;
  slider.addEventListener('input', function () {
    stage.style.setProperty('--fit', String(slider.value / 100));
    slider.setAttribute('aria-valuetext', slider.value + ' per cent');
  });
  slider.addEventListener('change', function () {
    kit.say('If the card fits the frame, the two thin slabs are as thick as the cup’s rim.');
  });
});
