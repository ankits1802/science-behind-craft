BP.figure('fig-three-temples', function (fig, kit) {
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
  var temples = fig.querySelector('.t3');
  pick(Array.prototype.slice.call(fig.querySelectorAll('.kv-pick button')), function (value) {
    temples.setAttribute('data-v', value);
    kit.say(value === 'word' ? 'The two photographs recoloured by us to match the GI’s words.' : 'The two photographs as taken.');
  });
});
