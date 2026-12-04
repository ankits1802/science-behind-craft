BP.figure('fig-grain-turn', function (fig, kit) {
  'use strict';
  var bar = fig.querySelector('.gt-keys');
  if (!bar) return;
  var buttons = Array.prototype.slice.call(bar.querySelectorAll('button'));
  var patterns = [fig.querySelector('#fig-grain-turn-bp'), fig.querySelector('#fig-grain-turn-bpf')];
  var name = fig.querySelector('[data-gt="name"]');
  var value = fig.querySelector('[data-gt="value"]');
  var strip = fig.querySelector('[data-gt="strip"]');

  function show(button) {
    var angle = button.getAttribute('data-a');
    patterns.forEach(function (pattern) {
      if (pattern) pattern.setAttribute('patternTransform', 'rotate(' + angle + ' 213 -2)');
    });
    if (name) name.textContent = button.getAttribute('data-name');
    if (value) value.textContent = button.getAttribute('data-value');
    if (strip) strip.textContent = button.getAttribute('data-strip');
    buttons.forEach(function (other) { other.setAttribute('aria-pressed', String(other === button)); });
  }

  function focusable(target) {
    buttons.forEach(function (button) { button.tabIndex = button === target ? 0 : -1; });
  }

  buttons.forEach(function (button) {
    button.addEventListener('click', function () {
      show(button);
      focusable(button);
      kit.say(button.getAttribute('data-say'));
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

  var pressed = buttons.filter(function (button) { return button.getAttribute('aria-pressed') === 'true'; })[0] || buttons[0];
  focusable(pressed);
});
