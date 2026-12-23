BP.figure('fig-rig', function (fig, kit) {
  'use strict';
  var button = fig.querySelector('[data-act="work"]');
  var parts = { bow: fig.querySelectorAll('.bow'), spin: fig.querySelectorAll('.spin'), drop: fig.querySelectorAll('.drop') };
  var frame = 0, working = false, on = true, began = 0;
  function place(time) {
    var swing = Math.sin(time / 210);
    parts.bow.forEach(function (bow) { bow.setAttribute('transform', 'translate(' + (swing * 24).toFixed(1) + ' 0)'); });
    parts.spin.forEach(function (spin) { spin.setAttribute('transform', 'translate(0 ' + (swing * 5).toFixed(1) + ')'); });
    parts.drop.forEach(function (drop, at) {
      var way = (time / 1500 + (at % 2) / 2) % 1;
      drop.setAttribute('cx', (250 - way * 74).toFixed(1));
      drop.setAttribute('cy', (268.4 + way * 10.6).toFixed(1));
    });
  }
  function step(time) {
    if (!began) began = time;
    place(time - began);
    frame = working && on && !kit.reduced() ? requestAnimationFrame(step) : 0;
  }
  function run() { if (working && on && !frame && !kit.reduced()) frame = requestAnimationFrame(step); }
  button.addEventListener('click', function () {
    working = !working;
    button.setAttribute('aria-pressed', String(working));
    button.textContent = working ? 'Rest the bow' : 'Work the bow';
    if (working && kit.reduced()) place(330);
    kit.say(working ? 'The string turns the shank one way, then the other. The drops keep coming.' : 'The bow is at rest.');
    run();
  });
  kit.seen(function (here) { on = here; run(); });
});
