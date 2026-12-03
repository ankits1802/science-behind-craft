BP.figure('fig-kiln-hundred', function (fig, kit) {
  'use strict';
  var grid = fig.querySelector('svg[data-grid]');
  var readings = Array.prototype.slice.call(fig.querySelectorAll('[data-readings] [data-reading]'));
  var again = fig.querySelector('[data-again]');
  var said = {
    half: 'One artisan family, 50:50: 50 of the 100 fit for sale after firing, 50 not.',
    fed: 'The Federal, a damage ratio of 30 to 40 per cent: 30 pieces drawn cracked and 10 more hatched for the range.'
  };

  function choose(reading) {
    grid.setAttribute('data-reading', reading);
    readings.forEach(function (button) { button.setAttribute('aria-pressed', String(button.getAttribute('data-reading') === reading)); });
    kit.say(said[reading] + (grid.hasAttribute('data-again') ? ' The broken pieces are back at the start.' : ''));
  }

  function restart(on) {
    if (on) grid.setAttribute('data-again', '');
    else grid.removeAttribute('data-again');
    again.setAttribute('aria-pressed', String(on));
    kit.say(on ? 'Any breakage after firing means starting again: the broken pieces go back to the start.' : said[grid.getAttribute('data-reading')]);
  }

  readings.forEach(function (button, at) {
    button.tabIndex = at === 0 ? 0 : -1;
    button.addEventListener('click', function () { choose(button.getAttribute('data-reading')); });
    button.addEventListener('keydown', function (event) {
      var last = readings.length - 1;
      var next = { ArrowRight: at === last ? 0 : at + 1, ArrowDown: at === last ? 0 : at + 1, ArrowLeft: at === 0 ? last : at - 1, ArrowUp: at === 0 ? last : at - 1, Home: 0, End: last }[event.key];
      if (next === undefined) return;
      event.preventDefault();
      readings.forEach(function (other, index) { other.tabIndex = index === next ? 0 : -1; });
      readings[next].focus();
      choose(readings[next].getAttribute('data-reading'));
    });
  });
  again.addEventListener('click', function () { restart(again.getAttribute('aria-pressed') !== 'true'); });
});
