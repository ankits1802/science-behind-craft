BP.figure('fig-hist-cloths', function (fig, kit) {
  'use strict';
  var drawings = Array.prototype.slice.call(fig.querySelectorAll('.fig-body svg'));
  var key = fig.querySelector('.fig-key [data-k="seal"]');
  if (!key) return;
  key.tabIndex = 0;
  key.addEventListener('click', function () {
    var on = key.getAttribute('aria-pressed') !== 'true';
    key.setAttribute('aria-pressed', String(on));
    drawings.forEach(function (drawing) {
      if (on) drawing.setAttribute('data-on', 'seal');
      else drawing.removeAttribute('data-on');
    });
    kit.say(on ? 'Cloths dated by their octroi seals: the head-dress and a dupatta of 1799, and the dupattas of 1853 and 1906.' : 'All thirteen dated cloths shown.');
  });
});
