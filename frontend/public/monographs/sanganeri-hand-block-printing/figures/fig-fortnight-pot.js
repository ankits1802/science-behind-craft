BP.figure('fig-fortnight-pot', function (fig, kit) {
  'use strict';
  var hand = fig.querySelector('.fp-hand line');
  var keys = Array.prototype.slice.call(fig.querySelectorAll('button[data-day]'));
  var SAY = {
    '10': 'Days 8 to 12: Gaatha has the iron and gur ferment in the sun’s heat into a runny iron-rich solution.',
    '11': 'Day 11: in the 2025 study, cloth dyed with cane-jaggery kasim came out deepest.',
    '12.5': 'Days 10 to 15: D’source has the iron, jaggery and salt buried under the ground to rot.',
    '14': 'Day 14: a fortnight in the closed pot; in the 2025 study, kasim’s pH between 3.5 and 4.5.',
    '30': 'Day 30: in the 2025 study, kasim’s pH had risen to between 5.5 and 6.5.'
  };

  function choose(key) {
    var day = Number(key.getAttribute('data-day'));
    hand.style.transform = 'translate(' + ((day - 14) * 8.8).toFixed(1) + 'px, 0)';
    keys.forEach(function (each) { each.setAttribute('aria-pressed', String(each === key)); });
    kit.say(SAY[key.getAttribute('data-day')]);
  }

  keys.forEach(function (key, at) {
    key.tabIndex = key.getAttribute('aria-pressed') === 'true' ? 0 : -1;
    key.addEventListener('click', function () { choose(key); });
    key.addEventListener('keydown', function (event) {
      var last = keys.length - 1;
      var next = { ArrowRight: at === last ? 0 : at + 1, ArrowDown: at === last ? 0 : at + 1, ArrowLeft: at === 0 ? last : at - 1, ArrowUp: at === 0 ? last : at - 1, Home: 0, End: last }[event.key];
      if (next === undefined) return;
      event.preventDefault();
      keys.forEach(function (each, index) { each.tabIndex = index === next ? 0 : -1; });
      keys[next].focus();
    });
  });
});
