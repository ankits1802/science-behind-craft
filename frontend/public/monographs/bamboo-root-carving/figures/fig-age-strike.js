BP.figure('fig-age-strike', function (fig, kit) {
  'use strict';
  var act = fig.querySelector('.ag-act');
  var button = fig.querySelector('[data-strike]');
  if (!act || !button) return;
  act.hidden = false;
  button.addEventListener('click', function () {
    fig.removeAttribute('data-play');
    if (!kit.reduced()) {
      void fig.getBoundingClientRect();
      fig.setAttribute('data-play', '');
    }
    kit.say('Struck: the immature root splits on thick, coarse fibres; the mature one on smooth fibres.');
  });
  kit.onMotion(function () { if (kit.reduced()) fig.removeAttribute('data-play'); });
});
