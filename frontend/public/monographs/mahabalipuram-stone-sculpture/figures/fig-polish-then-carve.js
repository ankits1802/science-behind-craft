BP.figure('fig-polish-then-carve', function (fig, kit) {
  'use strict';
  function all(selector) { return Array.prototype.slice.call(fig.querySelectorAll(selector)); }
  function rove(bar) {
    var buttons = Array.prototype.slice.call(bar.querySelectorAll('button'));
    function hold(target) { buttons.forEach(function (button) { button.tabIndex = button === target ? 0 : -1; }); }
    bar.addEventListener('focusin', function (event) { if (buttons.indexOf(event.target) >= 0) hold(event.target); });
    bar.addEventListener('keydown', function (event) {
      var at = buttons.indexOf(document.activeElement);
      var step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
      if (at < 0 || !step) return;
      event.preventDefault();
      buttons[(at + step + buttons.length) % buttons.length].focus();
    });
    hold(buttons[0]);
    bar.hidden = false;
    return buttons;
  }
  var buttons = rove(fig.querySelector('.pc-keys'));
  var tracks = all('.pc-tracks > div');
  var timer = 0;
  buttons.forEach(function (button) {
    button.addEventListener('click', function () {
      var key = button.getAttribute('data-k');
      clearTimeout(timer);
      buttons.forEach(function (other) { other.setAttribute('aria-pressed', String(other === button)); });
      tracks.forEach(function (track) {
        var steps = Array.prototype.slice.call(track.querySelectorAll('.pc-step'));
        var chosen = track.getAttribute('data-k') === key;
        steps.forEach(function (step) { step.classList.toggle('wait', chosen && !kit.reduced()); });
        if (!chosen || kit.reduced()) return;
        (function next(at) {
          if (at === steps.length) return;
          steps[at].classList.remove('wait');
          timer = setTimeout(function () { next(at + 1); }, 650);
        })(0);
      });
      kit.say(key === 'first' ? 'The last touch is the chisel: the line stays cut.' : 'The last touch is the sandpaper: line and skin are rubbed alike.');
    });
  });
});
