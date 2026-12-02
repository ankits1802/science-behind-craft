BP.figure('fig-pot-motifs', function (fig, kit) {
  'use strict';
  var tiles = Array.prototype.slice.call(fig.querySelectorAll('.pm-j'));
  var button = fig.querySelector('[data-repeat]');
  var SAY = { 1: 'One tile of the lattice.', 2: 'Four tiles: their lines meet at the shared edges.', 4: 'Sixteen tiles: one unbroken lattice.' };
  var stage = 4;
  var timers = [];

  function show(ring) {
    stage = ring;
    tiles.forEach(function (tile) { tile.hidden = Number(tile.getAttribute('data-ring')) > ring; });
  }

  function stop() {
    timers.forEach(clearTimeout);
    timers = [];
  }

  button.addEventListener('click', function () {
    stop();
    if (kit.reduced()) {
      var next = stage === 4 ? 1 : stage === 1 ? 2 : 4;
      show(next);
      kit.say(SAY[next]);
      return;
    }
    show(1);
    kit.say(SAY[1]);
    timers.push(setTimeout(function () { show(2); kit.say(SAY[2]); }, 700));
    timers.push(setTimeout(function () { show(4); kit.say(SAY[4]); }, 1400));
  });

  kit.onMotion(function () {
    if (kit.reduced() && timers.length) { stop(); show(4); }
  });
});
