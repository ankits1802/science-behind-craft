BP.figure('fig-acid-drop', function (fig, kit) {
  'use strict';
  var stage = fig.querySelector('.ad');
  var bar = fig.querySelector('.ad-ctl');
  if (!stage || !bar) return;
  var button = bar.querySelector('button');
  var paused = false;
  var inView = false;

  function apply() {
    var moving = !kit.reduced() && inView && !paused;
    stage.classList.toggle('run', moving);
    bar.hidden = kit.reduced();
  }

  button.addEventListener('click', function () {
    paused = !paused;
    button.setAttribute('aria-pressed', String(paused));
    apply();
    kit.say(paused ? 'Paused: the bubbles rest where they are drawn.' : 'Playing: bubbles rise from the samples that fizz.');
  });

  kit.seen(function (visible) {
    inView = visible;
    apply();
  });

  kit.onMotion(apply);
  apply();
});
