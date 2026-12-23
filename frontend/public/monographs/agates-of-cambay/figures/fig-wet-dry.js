BP.figure('fig-wet-dry', function (fig, kit) {
  'use strict';
  var button = fig.querySelector('[data-act="grind"]');
  var counts = fig.querySelectorAll('.num');
  var dust = fig.querySelectorAll('.dustp');
  var frame = 0;
  function show(share, done) {
    counts.forEach(function (count) { count.textContent = share < 1 ? Math.floor(share * 7.5) + ' pieces' : '7 or 8 a minute'; });
    dust.forEach(function (cloud) { cloud.style.opacity = share; });
    if (done) kit.say('One minute: seven or eight dry pieces, and the dust. For wet stones no source we read gives a count.');
  }
  button.addEventListener('click', function () {
    cancelAnimationFrame(frame);
    if (kit.reduced()) { show(1, true); return; }
    var began = 0;
    kit.say('Grinding. This minute lasts ten seconds.');
    function step(time) {
      if (!began) began = time;
      var share = (time - began) / 10000;
      if (share < 1) { show(share); frame = requestAnimationFrame(step); } else show(1, true);
    }
    frame = requestAnimationFrame(step);
  });
});
