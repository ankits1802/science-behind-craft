BP.figure('fig-palette-mines', function (fig, kit) {
  'use strict';
  var map = fig.querySelector('.fig-body svg');
  var buttons = Array.prototype.slice.call(fig.querySelectorAll('[data-when]')).filter(function (each) { return each.tagName === 'BUTTON'; });
  var said = {
    then: 'The old sources: blue and green from Khetri, purple from Bharatpur, yellow from Karauli.',
    now: 'Cobalt today: no production in India from primary cobalt resources; demand met through imports. Cobalt occurrences are reported from Jhunjhunu district.'
  };

  function show(when) {
    buttons.forEach(function (button) { button.setAttribute('aria-pressed', String(button.getAttribute('data-when') === when)); });
    map.setAttribute('data-when', when);
    kit.say(said[when]);
  }

  buttons.forEach(function (button) {
    button.addEventListener('click', function () { show(button.getAttribute('data-when')); });
  });
});
