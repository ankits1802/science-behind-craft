BP.figure('fig-tombstone', function (fig, kit) {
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
  var drawing = fig.querySelector('.tm-map > svg');
  pick(Array.prototype.slice.call(fig.querySelectorAll('.kv-pick button')), function (value) {
    drawing.setAttribute('data-v', value);
    kit.say(value === 'stone' ? 'From St Thomas Mount to a grave in Kolkata.' : 'From the grave in Kolkata to the rock of Mahabalipuram.');
  });
});
