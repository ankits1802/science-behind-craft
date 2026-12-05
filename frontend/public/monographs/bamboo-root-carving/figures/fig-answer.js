BP.figure('fig-answer', function (fig, kit) {
  'use strict';
  var bar = fig.querySelector('.an-keys');
  if (!bar) return;
  var buttons = Array.prototype.slice.call(bar.querySelectorAll('button'));
  var rows = Array.prototype.slice.call(fig.querySelectorAll('.an-parts > li'));
  var shown = '';

  function light(part) {
    shown = part;
    if (part) fig.setAttribute('data-zone', part);
    else fig.removeAttribute('data-zone');
    rows.forEach(function (li) { li.classList.toggle('on', li.getAttribute('data-part') === part); });
    buttons.forEach(function (button) { button.setAttribute('aria-pressed', String(button.getAttribute('data-part') === part)); });
  }

  function focusable(target) {
    buttons.forEach(function (button) { button.tabIndex = button === target ? 0 : -1; });
  }

  buttons.forEach(function (button) {
    button.addEventListener('click', function () {
      var part = button.getAttribute('data-part');
      var next = shown === part ? '' : part;
      light(next);
      focusable(button);
      kit.say(next ? button.getAttribute('data-say') : 'All three parts shown.');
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
    else if (event.key === 'Escape') { light(''); kit.say('All three parts shown.'); return; }
    else return;
    event.preventDefault();
    focusable(buttons[to]);
    buttons[to].focus();
  });

  focusable(buttons[0]);
  bar.hidden = false;
});
