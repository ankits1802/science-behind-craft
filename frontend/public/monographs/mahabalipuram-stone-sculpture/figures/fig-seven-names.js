BP.figure('fig-seven-names', function (fig, kit) {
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
    "epi": "The epigraphists’ list gives two names: the great carpenter Kevātaṉ, and Kollaṉ Śēmagaṉ.",
    "gi": "The GI journal gives one name as its example, KevadaPerumtaccan, and reads it as great sculptor."
  };
  pick(fig.querySelector('.kv-pick'), function (value) {
    stage.setAttribute('data-v', value);
    kit.say(said[value]);
  });
});
