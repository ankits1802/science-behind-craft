BP.figure('fig-double', function (fig, kit) {
  'use strict';
  var stage = fig.querySelector('.db');
  var bar = fig.querySelector('.db-ctl');
  if (!stage || !bar) return;
  var button = bar.querySelector('button');

  button.addEventListener('click', function () {
    var lifted = button.getAttribute('aria-pressed') !== 'true';
    button.setAttribute('aria-pressed', String(lifted));
    if (lifted) stage.setAttribute('data-lifted', '');
    else stage.removeAttribute('data-lifted');
    kit.say(lifted ? 'Crystal lifted: the middle word is seen once.' : 'Crystal laid down: through the calcite the middle word is seen twice.');
  });

  bar.hidden = false;
});
