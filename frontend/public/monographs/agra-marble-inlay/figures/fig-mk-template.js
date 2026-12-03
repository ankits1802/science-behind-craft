BP.figure('fig-mk-template', function (fig, kit) {
  'use strict';
  var bar = fig.querySelector('[data-tp-tools]');
  var word = fig.querySelector('[data-tp-word]');
  if (!bar) return;
  var buttons = Array.prototype.slice.call(bar.querySelectorAll('button'));
  var stones = Array.prototype.slice.call(fig.querySelectorAll('.tp-stone'));
  var words = ['the stone before grinding', 'after the first pass', 'after the second pass', 'edge meets the template'];
  function show(pass, focus) {
    stones.forEach(function (s) {
      var p = Number(s.getAttribute('data-pass'));
      s.classList.toggle('now', p === pass);
      s.classList.toggle('off', p > pass);
    });
    if (word) word.textContent = words[pass];
    buttons.forEach(function (b) {
      var on = Number(b.getAttribute('data-pass')) === pass;
      b.setAttribute('aria-pressed', String(on));
      b.tabIndex = on ? 0 : -1;
      if (on && focus) b.focus();
    });
    kit.say(pass === 0 ? 'The rough stone, larger than its petal’s template.' : 'Pass ' + pass + ' of 3: ' + words[pass] + '.');
  }
  buttons.forEach(function (b, i) {
    b.addEventListener('click', function () { show(Number(b.getAttribute('data-pass')), false); });
    b.addEventListener('keydown', function (e) {
      var next = null;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = buttons[(i + 1) % buttons.length];
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = buttons[(i + buttons.length - 1) % buttons.length];
      else if (e.key === 'Home') next = buttons[0];
      else if (e.key === 'End') next = buttons[buttons.length - 1];
      if (!next) return;
      e.preventDefault();
      show(Number(next.getAttribute('data-pass')), true);
    });
  });
});
