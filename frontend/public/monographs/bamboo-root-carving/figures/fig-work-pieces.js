BP.figure('fig-work-pieces', function (fig, kit) {
  'use strict';
  var bar = fig.querySelector('.wp-keys');
  if (!bar) return;
  var buttons = Array.prototype.slice.call(bar.querySelectorAll('button'));
  var cards = Array.prototype.slice.call(fig.querySelectorAll('.wp-row > li'));

  function show(maker) {
    if (maker) fig.setAttribute('data-maker', maker);
    else fig.removeAttribute('data-maker');
    buttons.forEach(function (button) { button.setAttribute('aria-pressed', String(button.getAttribute('data-maker') === maker)); });
  }

  function focusable(target) {
    buttons.forEach(function (button) { button.tabIndex = button === target ? 0 : -1; });
  }

  function count(maker) {
    return cards.filter(function (li) { return li.getAttribute('data-maker') === maker; }).length;
  }

  buttons.forEach(function (button) {
    button.addEventListener('click', function () {
      var maker = button.getAttribute('data-maker');
      show(maker);
      focusable(button);
      kit.say(maker ? button.textContent + ': ' + count(maker) + ' of the ' + cards.length + ' pieces.' : 'Both carvers: all ' + cards.length + ' pieces.');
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
