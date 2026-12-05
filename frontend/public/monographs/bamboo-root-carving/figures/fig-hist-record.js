BP.figure('fig-hist-record', function (fig, kit) {
  'use strict';
  var bar = fig.querySelector('.hr-keys');
  if (!bar) return;
  var buttons = Array.prototype.slice.call(bar.querySelectorAll('button'));
  var all = fig.querySelectorAll('svg .hr-o .hr-dot, svg .hr-o .hr-span').length;
  var root = fig.querySelectorAll('svg .hr-r .hr-dot, svg .hr-r .hr-span').length;

  function show(view) {
    fig.classList.toggle('only-root', view === 'root');
    buttons.forEach(function (button) {
      button.setAttribute('aria-pressed', String(button.getAttribute('data-v') === view));
    });
  }

  function focusable(target) {
    buttons.forEach(function (button) { button.tabIndex = button === target ? 0 : -1; });
  }

  buttons.forEach(function (button) {
    button.addEventListener('click', function () {
      var view = button.getAttribute('data-v');
      show(view);
      focusable(button);
      kit.say(view === 'root' ? 'Carved roots and their carvers: ' + root + ' dates; the other ' + all + ' records are faded.' : 'Every record: ' + (all + root) + ' dated marks on the rail.');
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

  show('all');
  focusable(buttons[0]);
  bar.hidden = false;
});
