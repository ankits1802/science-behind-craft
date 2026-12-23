BP.figure('fig-one-two', function (fig, kit) {
  'use strict';
  var button = fig.querySelector('[data-act="turn"]');
  var tips = fig.querySelectorAll('.whirl');
  var frame = 0, turning = false, on = true;
  function place(angle) { tips.forEach(function (tip) { tip.setAttribute('transform', 'rotate(' + angle.toFixed(1) + ')'); }); }
  function step(time) {
    place(Math.sin(time / 420) * 200);
    frame = turning && on && !kit.reduced() ? requestAnimationFrame(step) : 0;
  }
  function run() { if (turning && on && !frame && !kit.reduced()) frame = requestAnimationFrame(step); }
  button.addEventListener('click', function () {
    turning = !turning;
    button.setAttribute('aria-pressed', String(turning));
    button.textContent = turning ? 'Stop both drills' : 'Turn both drills';
    if (kit.reduced()) place(turning ? 60 : 0);
    kit.say(turning ? 'One diamond spins on the spot. Two walk round a ring.' : 'Both drills are still.');
    run();
  });
  kit.seen(function (here) { on = here; run(); });
});
