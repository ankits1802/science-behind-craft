BP.figure('fig-window', function (fig, kit) {
  'use strict';
  var stones = Array.prototype.slice.call(fig.querySelectorAll('[data-peb]'));
  var shut = fig.querySelector('[data-act="shut"]');
  var all = fig.querySelector('[data-act="all"]');
  var blows = Infinity;
  function set(stone, open) { stone.classList.toggle('open', open); stone.setAttribute('aria-pressed', String(open)); }
  stones.forEach(function (stone) {
    stone.addEventListener('click', function () {
      if (stone.classList.contains('open')) { kit.say('This one is open: ' + stone.getAttribute('data-in') + '.'); return; }
      if (blows < 1) { kit.say('No blows left. Which of the shut ones would you buy? Then open all nine.'); return; }
      blows -= 1;
      set(stone, true);
      kit.say('Inside: ' + stone.getAttribute('data-in') + '.' + (blows === Infinity ? '' : blows ? ' Blows left: ' + blows + '.' : ' That was your last blow. Choose what to buy, then open all nine.'));
    });
  });
  shut.addEventListener('click', function () {
    blows = 3;
    stones.forEach(function (stone) { set(stone, false); });
    kit.say('Nine shut stones, and three blows. Tap a stone to open a window.');
  });
  all.addEventListener('click', function () {
    blows = 0;
    stones.forEach(function (stone) { set(stone, true); });
    kit.say('All nine are open. Would you have paid the same for each?');
  });
});
