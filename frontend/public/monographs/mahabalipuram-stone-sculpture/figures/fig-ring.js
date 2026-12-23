BP.figure('fig-ring', function (fig, kit) {
  'use strict';
  function pick(buttons, choose) {
    buttons.forEach(function (button, index) {
      button.addEventListener('click', function () { set(index); choose(button.dataset.v, true); });
      button.addEventListener('keydown', function (event) {
        var step = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0;
        if (!step) return;
        event.preventDefault();
        buttons[(index + step + buttons.length) % buttons.length].focus();
      });
    });
    function set(index) {
      buttons.forEach(function (button, place) {
        button.setAttribute('aria-pressed', String(place === index));
        button.tabIndex = place === index ? 0 : -1;
      });
    }
    return set;
  }
  var stones = fig.querySelector('.rings3');
  var SAID = { ring: 'It rings on: the sound the carvers want.', knock: 'One dead knock: a “black sound”.' };
  var WATER = { dry: 'Dry, the crack is easy to miss.', wet: 'Every stone is wet all over.', wait: 'The whole stone has dried. The water that went into the crack stays.' };
  var players = Array.prototype.slice.call(fig.querySelectorAll('audio'));
  Array.prototype.slice.call(fig.querySelectorAll('[data-play]')).forEach(function (button) {
    var stone = button.closest('.rb');
    var sound = stone.querySelector('audio');
    button.addEventListener('click', function () {
      players.forEach(function (player) { player.pause(); player.closest('.rb').classList.remove('on'); });
      void stone.offsetWidth;
      stone.classList.add('on');
      sound.currentTime = 0;
      var started = sound.play();
      if (started && started.catch) started.catch(function () { kit.say('This browser would not play the sound. The line under the stone shows it.'); });
      kit.say(SAID[button.dataset.play] + ' Generated sound, not a recording of this stone.');
    });
    sound.addEventListener('ended', function () { stone.classList.remove('on'); });
  });
  kit.seen(function (inside) { if (!inside) players.forEach(function (player) { player.pause(); }); });
  pick(Array.prototype.slice.call(fig.querySelectorAll('.kv-pick button')), function (value) {
    stones.setAttribute('data-w', value);
    kit.say(WATER[value]);
  });
});
