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
  var close = Array.prototype.slice.call(fig.querySelectorAll('.tc-close > div'));
  var photo = fig.querySelector('.ph > svg');
  var SAID = {
    polish: 'Smooth and dark: the face and the chest.',
    strike: 'Tooled and pale: the hair, the beard and the robe.'
  };
  pick(Array.prototype.slice.call(fig.querySelectorAll('.kv-pick button')), function (value) {
    photo.setAttribute('data-lit', value);
    close.forEach(function (part) { part.classList.toggle('on', part.dataset.k === value); });
    kit.say(SAID[value]);
  });
});
