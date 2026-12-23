BP.figure('fig-rust', function (fig, kit) {
  'use strict';
  var bar = fig.querySelector('[data-acts]');
  bar.addEventListener('click', function (event) {
    var button = event.target.closest('[data-a]');
    if (!button) return;
    var wet = button.getAttribute('data-a') === 'wet';
    fig.classList.toggle('soak', wet);
    kit.say(wet ? 'Water stands on both pieces.' : 'Dry again. The box looks as before; the disc has a white crust.');
  });
  bar.hidden = false;
});
