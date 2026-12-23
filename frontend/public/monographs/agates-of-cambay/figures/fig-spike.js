BP.figure('fig-spike', function (fig, kit) {
  'use strict';
  var hams = fig.querySelectorAll('.ham');
  var chips = Array.prototype.slice.call(fig.querySelectorAll('.chip'));
  var homes = chips.map(function (chip) { return chip.getAttribute('transform'); });
  var flies = fig.querySelectorAll('.fly, .scar');
  var waves = Array.prototype.slice.call(fig.querySelectorAll('.wave'));
  var ask = fig.querySelector('.ask');
  var keys = {};
  fig.querySelectorAll('[data-act]').forEach(function (key) { keys[key.getAttribute('data-act')] = key; });
  var frame = 0;
  function hammer(angle) { hams.forEach(function (ham) { ham.setAttribute('transform', 'rotate(' + angle.toFixed(1) + ' 2 226)'); }); }
  function chipped(share) {
    chips.forEach(function (chip, at) {
      var spike = homes[at].indexOf('rotate') < 0;
      var back = (1 - share) * (spike ? -17 : 14);
      chip.setAttribute('transform', 'translate(' + back + ' ' + ((1 - share) * 14).toFixed(1) + ') ' + homes[at]);
      chip.style.opacity = share ? 1 : 0;
    });
    flies.forEach(function (mark) { mark.style.opacity = share; });
  }
  function tell(shown) { fig.classList.toggle('is-asking', !shown); }
  function rest() { tell(true); hammer(0); chipped(1); waves.forEach(function (wave) { wave.style.opacity = ''; }); }
  function strike(then) {
    cancelAnimationFrame(frame);
    ask.hidden = true;
    if (kit.reduced()) { rest(); then(); return; }
    var began = 0;
    chipped(0);
    function step(time) {
      if (!began) began = time;
      var t = time - began;
      hammer(t < 500 ? -20 * Math.sin(Math.min(1, t / 500) * Math.PI / 2) : -20 * Math.max(0, 1 - (t - 500) / 130));
      waves.forEach(function (wave, at) { wave.style.opacity = t > 630 + at * 90 ? 1 : 0; });
      if (t > 1000) chipped(Math.min(1, (t - 1000) / 420));
      if (t < 1420) frame = requestAnimationFrame(step);
      else { rest(); then(); }
    }
    frame = requestAnimationFrame(step);
  }
  keys.strike.addEventListener('click', function () { strike(function () { kit.say('Struck on the left. On the iron point the chip leaves on the right; on the anvil it leaves under the hammer.'); }); });
  keys.guess.addEventListener('click', function () {
    cancelAnimationFrame(frame);
    hammer(-20);
    chipped(0);
    waves.forEach(function (wave) { wave.style.opacity = 0; });
    tell(false);
    ask.hidden = false;
    kit.say('The chips are hidden. Make your guess.');
    keys.under.focus();
  });
  function answer(right) {
    ask.hidden = true;
    keys.guess.focus();
    strike(function () { kit.say(right ? 'Yes. It leaves at the iron point, the far side from the hammer.' : 'That is the anvil’s way. On the iron point it leaves on the far side.'); });
  }
  keys.under.addEventListener('click', function () { answer(false); });
  keys.point.addEventListener('click', function () { answer(true); });
});
