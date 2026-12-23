BP.figure('fig-hood', function (fig, kit) {
  'use strict';
  var button = fig.querySelector('[data-act="hood"]');
  var on = true;
  button.addEventListener('click', function () {
    on = !on;
    fig.classList.toggle('bare', !on);
    button.textContent = on ? 'Take the hood off' : 'Fit the hood';
    fig.querySelectorAll('[data-left]').forEach(function (word) { word.textContent = on ? '7' : '100'; });
    kit.say(on ? 'Hood on: seven parts in a hundred of the dust still reach the grinder.' : 'Hood off: all hundred.');
  });
});
