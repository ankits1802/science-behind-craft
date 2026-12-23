BP.figure('fig-hollow', function (fig, kit) {
  'use strict';
  var range = fig.querySelector('input');
  var parts = { n: 0, b: 130, f: 260 };
  function set() {
    var pull = Number(range.value) / 100;
    Object.keys(parts).forEach(function (key) {
      fig.querySelector('[data-part="' + key + '"]').setAttribute('transform', 'translate(0 ' + (130 + (parts[key] - 130) * pull).toFixed(1) + ')');
    });
    fig.classList.toggle('joined', pull < 0.5);
  }
  range.addEventListener('input', function () {
    set();
    if (range.value === '0') kit.say('Joined: the two seams close at the rings.');
    if (range.value === '100') kit.say('Neck, belly and base apart.');
  });
  range.parentNode.hidden = false;
  set();
});
