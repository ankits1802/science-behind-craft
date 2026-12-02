BP.figure('fig-fifteen-days', function (fig, kit) {
  'use strict';
  var svg = fig.querySelector('.fig-body svg');
  var buttons = Array.prototype.slice.call(fig.querySelectorAll('button[data-show]'));
  var said = {
    all: 'Every stage shown: work, waiting and the days the sources do not account for.',
    wait: 'Only the waiting shown: the dough resting, the piece drying in its mould, the kiln cooling.'
  };

  buttons.forEach(function (button) {
    button.addEventListener('click', function () {
      var show = button.getAttribute('data-show');
      svg.setAttribute('data-show', show);
      buttons.forEach(function (each) { each.setAttribute('aria-pressed', String(each === button)); });
      kit.say(said[show]);
    });
  });
});
