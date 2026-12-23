BP.figure('fig-eyelid', function (fig, kit) {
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
  var stones = fig.querySelector('.eyes');
  pick(Array.prototype.slice.call(fig.querySelectorAll('.kv-pick button')), function (value) {
    stones.setAttribute('data-v', value);
    kit.say(value === 'fine' ? 'Blue metal is the one said to hold details better.' : 'The two granites can be kept outside.');
  });
});
