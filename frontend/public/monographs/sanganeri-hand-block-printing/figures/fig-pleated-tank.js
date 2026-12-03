BP.figure('fig-pleated-tank', function (fig, kit) {
  'use strict';
  var art = fig.querySelector('.pt-art');
  var key = fig.querySelector('button[data-pleats]');

  key.addEventListener('click', function () {
    var closed = key.getAttribute('aria-pressed') !== 'true';
    key.setAttribute('aria-pressed', String(closed));
    art.setAttribute('data-pleats', closed ? 'closed' : 'open');
    kit.say(closed ? 'Two pleats left closed: the air in them kept the dye out, and the lifted cloth is patchy.' : 'Every pleat opened under the liquor: the lifted cloth is evenly blue.');
  });
});
