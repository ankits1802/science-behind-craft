BP.figure('fig-forest-hills', function (fig, kit) {
  'use strict';
  var stage = fig.querySelector('[data-stage]');
  var box = fig.querySelector('.mk-ctl');
  var pick = box && box.querySelector('select');
  if (!stage || !pick) return;
  box.hidden = false;
  pick.addEventListener('change', function () {
    var key = pick.value;
    if (key) stage.setAttribute('data-on', key); else stage.removeAttribute('data-on');
    var chosen = pick.options[pick.selectedIndex];
    kit.say(key && chosen ? chosen.getAttribute('data-say') : stage.getAttribute('data-all'));
  });
});
