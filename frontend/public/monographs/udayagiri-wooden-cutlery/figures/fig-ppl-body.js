BP.figure('fig-ppl-body', function (fig, kit) {
  'use strict';
  var bar = fig.querySelector('.bd-keys');
  if (!bar) return;
  var buttons = Array.prototype.slice.call(bar.querySelectorAll('button'));
  var parts = Array.prototype.slice.call(fig.querySelectorAll('svg [data-r]'));
  var shown = '';

  function mark(region) {
    shown = region;
    parts.forEach(function (g) { g.classList.toggle('on', g.getAttribute('data-r') === region); });
    buttons.forEach(function (button) { button.setAttribute('aria-pressed', String(button.getAttribute('data-r') === region)); });
  }

  function focusable(target) {
    buttons.forEach(function (button) { button.tabIndex = button === target ? 0 : -1; });
  }

  buttons.forEach(function (button) {
    button.addEventListener('click', function () {
      var region = button.getAttribute('data-r');
      var next = shown === region ? '' : region;
      mark(next);
      focusable(button);
      var share = button.querySelector('b') ? button.querySelector('b').textContent : '';
      var name = button.textContent.replace(share, '').trim();
      kit.say(next ? name + ': ' + share + ' of the 100 artisans reported symptoms there. Marked on the carver.' : 'No part of the body marked.');
    });
  });

  bar.addEventListener('keydown', function (event) {
    var at = buttons.indexOf(document.activeElement);
    if (at < 0) return;
    var to = at;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') to = (at + 1) % buttons.length;
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') to = (at - 1 + buttons.length) % buttons.length;
    else if (event.key === 'Home') to = 0;
    else if (event.key === 'End') to = buttons.length - 1;
    else return;
    event.preventDefault();
    focusable(buttons[to]);
    buttons[to].focus();
  });

  focusable(buttons[0]);
  bar.hidden = false;
});
