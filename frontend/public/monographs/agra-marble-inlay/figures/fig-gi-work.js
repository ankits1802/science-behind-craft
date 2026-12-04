BP.figure('fig-gi-work', function (fig, kit) {
  'use strict';
  var bar = fig.querySelector('.gw-keys');
  if (!bar) return;
  var buttons = Array.prototype.slice.call(bar.querySelectorAll('button'));
  var marks = Array.prototype.slice.call(fig.querySelectorAll('.gw-hl .hl'));
  var rows = Array.prototype.slice.call(fig.querySelectorAll('.gw-list li'));
  var shown = '';

  function mark(clause) {
    shown = clause;
    marks.forEach(function (g) { g.classList.toggle('on', g.getAttribute('data-c') === clause); });
    rows.forEach(function (li) { li.classList.toggle('on', li.getAttribute('data-c') === clause); });
    buttons.forEach(function (button) { button.setAttribute('aria-pressed', String(button.getAttribute('data-c') === clause)); });
  }

  function focusable(target) {
    buttons.forEach(function (button) { button.tabIndex = button === target ? 0 : -1; });
  }

  buttons.forEach(function (button) {
    button.addEventListener('click', function () {
      var clause = button.getAttribute('data-c');
      var next = shown === clause ? '' : clause;
      mark(next);
      focusable(button);
      kit.say(next ? 'Clause ' + next + ', ' + button.textContent.replace(/^\d+/, '') + ': marked on the table top.' : 'No clause marked.');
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
