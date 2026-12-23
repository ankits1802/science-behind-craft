BP.figure('fig-where-gods-went', function (fig, kit) {
  'use strict';
  function pick(bar, choose) {
    var buttons = Array.prototype.slice.call(bar.querySelectorAll('button'));
    function set(index) {
      buttons.forEach(function (button, place) {
        button.setAttribute('aria-pressed', String(place === index));
        button.tabIndex = place === index ? 0 : -1;
      });
    }
    buttons.forEach(function (button, index) {
      button.addEventListener('click', function () { set(index); choose(button.dataset.v, button); });
      button.addEventListener('keydown', function (event) {
        var step = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0;
        if (!step) return;
        event.preventDefault();
        buttons[(index + step + buttons.length) % buttons.length].focus();
      });
    });
    return set;
  }
  var stage = fig.querySelector('.stage');
  var said = {
    "all": "All nine lines: five end in a named piece, four in a country alone.",
    "named": "Named pieces only: Malaysia, Mauritius, Bihar, Kauai and West Germany.",
    "open": "Countries only: the United States, Sri Lanka, Burma and the Maldives."
  };
  pick(fig.querySelector('.kv-pick'), function (value) {
    stage.setAttribute('data-v', value);
    kit.say(said[value]);
  });
});
