BP.figure('fig-two-colours', function (fig, kit) {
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
  var drawing = fig.querySelector('.tc-r > svg');
  var photo = fig.querySelector('.ph > svg');
  var buttons = Array.prototype.slice.call(fig.querySelectorAll('.kv-pick button'));
  if (!drawing || !photo || !buttons.length) return;
  var SAID = {
    polish: 'Smooth and dark, like the face and chest in the photograph.',
    strike: 'Pitted and pale, like the hair, beard and robe in the photograph.',
    oil: 'Darker and glossy. The photograph does not say whether this statue was oiled.',
    whiten: 'Smoothed and whitened. The photograph does not say whether this statue was boiled.'
  };
  pick(buttons, function (value) {
    drawing.setAttribute('data-v', value);
    photo.setAttribute('data-lit', value);
    kit.say(SAID[value]);
  });
});
