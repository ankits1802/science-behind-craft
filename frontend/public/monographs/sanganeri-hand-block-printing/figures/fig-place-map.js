BP.figure('fig-place-map', function (fig, kit) {
  'use strict';
  var stage = fig.querySelector('[data-stage]');
  var pick = fig.querySelector('.pm-ctl select');
  if (!stage || !pick) return;
  function show() {
    var key = pick.value;
    if (key) stage.setAttribute('data-on', key); else stage.removeAttribute('data-on');
    var chosen = pick.options[pick.selectedIndex];
    kit.say(key && chosen ? chosen.getAttribute('data-say') : stage.getAttribute('data-all'));
  }
  pick.addEventListener('change', show);
});
