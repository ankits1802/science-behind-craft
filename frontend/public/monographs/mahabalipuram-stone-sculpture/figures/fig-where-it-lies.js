BP.figure('fig-where-it-lies', function (fig, kit) {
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
  var drawing = fig.querySelector('.wl3 svg');
  var SAID = { meet: 'Male to pillars and temples; female, which rings, to idols.', talk: 'Male to the base of a linga; a third kind to waste.', deity: 'Female to deities, because it is pliable and holds the form.', mandan: 'The masculine stone is the one that rings like a bell.' };
  pick(Array.prototype.slice.call(fig.querySelectorAll('.kv-pick button')), function (value) {
    drawing.setAttribute('data-v', value);
    kit.say(SAID[value]);
  });
});
