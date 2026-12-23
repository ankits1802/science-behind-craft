BP.figure('fig-groove', function (fig, kit) {
  'use strict';
  var button = fig.querySelector('[data-act="press"]');
  var raws = Array.prototype.slice.call(fig.querySelectorAll('.raw'));
  var rounds = Array.prototype.slice.call(fig.querySelectorAll('.round'));
  var frame = 0;
  function show(share) {
    raws.forEach(function (raw) { raw.style.opacity = 1 - share; });
    rounds.forEach(function (round) { round.style.opacity = share; });
  }
  function turn(angle) {
    raws.concat(rounds).forEach(function (bead, at) {
      bead.setAttribute('transform', angle ? 'rotate(' + angle.toFixed(0) + ' ' + (53 + (at % 6) * 46) + ' 101)' : '');
    });
  }
  button.addEventListener('click', function () {
    cancelAnimationFrame(frame);
    if (kit.reduced()) { show(1); kit.say('Six chipped blanks, six spheres.'); return; }
    var began = 0;
    show(0);
    kit.say('Six rough blanks go on.');
    function step(time) {
      if (!began) began = time;
      var t = (time - began) / 3000;
      if (t < 1) {
        turn(t * 1440);
        show(Math.max(0, (t - 0.25) / 0.75));
        frame = requestAnimationFrame(step);
      } else { turn(0); show(1); kit.say('Three seconds, six spheres. Possehl wrote only “a matter of seconds”.'); }
    }
    frame = requestAnimationFrame(step);
  });
});
