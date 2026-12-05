BP.figure('fig-ppl-body', function (fig, kit) {
  'use strict';
  var bar = fig.querySelector('.bd-keys');
  if (!bar) return;
  var buttons = Array.prototype.slice.call(bar.querySelectorAll('button'));
  var parts = Array.prototype.slice.call(fig.querySelectorAll('svg [data-r]'));
  var SAID = {
    eyes: 'Eyes: close sight for fine work, and poor light bends the neck further. Named in the Centre’s report; not measured.',
    mouth: 'Nose and mouth: the paper machine’s dust, and coughing, in an artisan’s words. The masks’ fit is unknown.',
    ears: 'Ears: the noise of the powered machines. Named in the Centre’s report; never measured.',
    neck: 'Neck: forward bending for close inspection. Named in the Centre’s report; angle and duration not measured.',
    cloth: 'Loose cloth: a saree caught by the paper machine, in an artisan’s words; the women now wear a uniform kurta.',
    back: 'Lower back: low seating and forward bending, named in the report; learners are taught to sit on a big mat, an artisan said.',
    wrists: 'Wrists and forearms: repeated filing, carving, drilling and sanding, and vibration. Named in the report; not measured.',
    fingers: 'Fingers and thumb: pinch grip and narrow blanks, named in the report; the tools cut everyone at first, an artisan said.',
    legs: 'Legs: a tool can strike the leg and pierce it, an artisan said.'
  };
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
      kit.say(next ? SAID[next] : 'No place marked.');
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
