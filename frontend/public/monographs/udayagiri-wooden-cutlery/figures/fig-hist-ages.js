BP.figure('fig-hist-ages', function (fig, kit) {
  'use strict';
  var bar = fig.querySelector('.ag-keys');
  if (!bar) return;
  var buttons = Array.prototype.slice.call(bar.querySelectorAll('button'));

  function show(view) {
    fig.classList.toggle('dated', view === 'dated');
    buttons.forEach(function (button) {
      var on = button.getAttribute('data-v') === view;
      button.setAttribute('aria-pressed', String(on));
      button.tabIndex = on ? 0 : -1;
    });
  }

  buttons.forEach(function (button) {
    button.addEventListener('click', function () {
      var view = button.getAttribute('data-v');
      show(view);
      kit.say(view === 'dated' ? 'Dated records only: the claims are faded, and the dated records stay.' : 'Every claim shown, with the dated records and the rulers.');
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
    buttons.forEach(function (button, i) { button.tabIndex = i === to ? 0 : -1; });
    buttons[to].focus();
  });

  show('all');
  bar.hidden = false;
});
