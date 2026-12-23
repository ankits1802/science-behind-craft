BP.figure('fig-seconds', function (fig, kit) {
  'use strict';
  var button = fig.querySelector('[data-act="go"]');
  var count = fig.querySelector('[data-count]');
  var stone = fig.querySelector('[data-stone]');
  var left = fig.querySelector('[data-left]');
  var right = fig.querySelector('[data-right]');
  var began = 0, timer = 0;
  function clock(hours) { return new Date(began + hours * 3600000).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }); }
  function draw(seconds) {
    var first = Math.min(1, seconds / 10) * 96, second = Math.max(0, Math.min(1, seconds / 10 - 1)) * 96;
    left.setAttribute('width', first.toFixed(1));
    right.setAttribute('x', (196 - second).toFixed(1));
    right.setAttribute('width', second.toFixed(1));
    count.textContent = Math.floor(seconds);
  }
  function tick() {
    var seconds = Math.min(20, (Date.now() - began) / 1000);
    draw(kit.reduced() ? Math.floor(seconds) : seconds);
    if (seconds < 20) return;
    clearInterval(timer);
    timer = 0;
    button.disabled = false;
    button.textContent = 'Start both again';
    kit.say('Twenty seconds: the small bead is through. The jasper drill has hardly begun.');
  }
  button.addEventListener('click', function () {
    if (timer) return;
    began = Date.now();
    button.disabled = true;
    button.textContent = 'Drilling';
    stone.textContent = 'A jasper drill started now would be through one centimetre of agate between ' + clock(2) + ' and ' + clock(10) + '. That is another bead, twice as long a hole.';
    kit.say('Both drills have started.');
    draw(0);
    timer = setInterval(tick, 100);
  });
});
