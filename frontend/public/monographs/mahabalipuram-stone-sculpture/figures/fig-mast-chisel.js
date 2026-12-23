BP.figure('fig-mast-chisel', function (fig, kit) {
  'use strict';
  var range = fig.querySelector('input');
  var box = fig.querySelector('.mast-dip');
  var tint = fig.querySelector('.mast-tint');
  if (!range || !box || !tint) return;
  var TOP = 1;
  var BOTTOM = 97;
  var TEETH = [0, 2.4, 0.6, 3.1, 1.2, 2.7, 0.2, 1.9, 3.3, 0.8, 2.2, 0.4, 2.9, 1.4, 3.2, 0.7, 2.5, 0.1, 1.8, 2.8, 0.5];
  var frame = 0;
  var played = false;
  function show(value) {
    var level = TOP + (BOTTOM - TOP) * value / 100;
    var edge = TEETH.map(function (tooth, index) { return (index * 5) + '% ' + (level + tooth).toFixed(2) + '%'; });
    tint.style.clipPath = value >= 100 ? 'inset(100% 0 0 0)' : value <= 0 ? 'none' : 'polygon(' + edge.join(',') + ',100% 100%,0% 100%)';
    tint.style.visibility = value >= 100 ? 'hidden' : 'visible';
    range.setAttribute('aria-valuetext', value >= 100 ? 'Beard, hair and robe struck pale' : value <= 0 ? 'Dark all over, before the chisel' : 'Struck pale for ' + Math.round(value) + ' per cent of the way down');
  }
  function stop() { cancelAnimationFrame(frame); frame = 0; }
  function settle() { stop(); range.value = 100; show(100); }
  function play() {
    var start = 0;
    played = true;
    function step(now) {
      if (!start) start = now;
      var time = now - start;
      var share = time < 1100 ? 0 : Math.min(1, (time - 1100) / 3000);
      var eased = share < 0.5 ? 2 * share * share : 1 - Math.pow(2 - 2 * share, 2) / 2;
      range.value = Math.round(eased * 100);
      show(eased * 100);
      frame = share < 1 ? requestAnimationFrame(step) : 0;
    }
    frame = requestAnimationFrame(step);
  }
  range.addEventListener('input', function () { stop(); played = true; show(Number(range.value)); });
  kit.onMotion(function () { if (kit.reduced()) settle(); });
  kit.seen(function (inside) {
    if (inside && !played && !kit.reduced()) setTimeout(function () { if (!played && !kit.reduced()) play(); }, 900);
    if (!inside && frame) settle();
  });
  box.hidden = false;
  show(100);
});
