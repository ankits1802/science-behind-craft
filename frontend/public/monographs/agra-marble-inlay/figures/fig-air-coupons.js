BP.figure('fig-air-coupons', function (fig, kit) {
  'use strict';
  var stage = fig.querySelector('[data-stage]');
  var bar = fig.querySelector('.fig-key[role="toolbar"]');
  if (!stage || !bar) return;
  var buttons = Array.prototype.slice.call(bar.querySelectorAll('button'));
  var words = {
    "taj": "Taj Mahal station: PM10 from 133 to 180 a year against 60; sulphur dioxide 4 to 9 against 20; nitrogen dioxide 14 to 23 against 30.",
    "itmad": "Itmad-ud-daullah station: PM10 from 147 to 214 a year against 60; sulphur dioxide 4 to 10 against 20; nitrogen dioxide 18 to 29 against 30.",
    "rambagh": "Rambagh station: PM10 from 142 to 278 a year against 60; sulphur dioxide 4 to 8 against 20; nitrogen dioxide 18 to 27 against 30.",
    "nunhai": "Nunhai station: PM10 from 185 to 306 a year against 60; sulphur dioxide 4 to 11 against 20; nitrogen dioxide 25 to 38 against 30."
  };
  bar.hidden = false;
  var current = buttons.filter(function (b) { return b.getAttribute('aria-pressed') === 'true'; })[0] || buttons[0];
  buttons.forEach(function (button) { button.tabIndex = button === current ? 0 : -1; });
  function choose(button, focus) {
    var key = button.getAttribute('data-st');
    var on = true;
    buttons.forEach(function (other) {
      other.setAttribute('aria-pressed', String(on && other === button));
      other.tabIndex = other === button ? 0 : -1;
    });
    if (on) stage.setAttribute('data-st', key); else stage.removeAttribute('data-st');
    if (focus) button.focus();
    kit.say(on ? words[key] : "");
  }
  buttons.forEach(function (button, index) {
    button.addEventListener('click', function () { choose(button, false); });
    button.addEventListener('keydown', function (event) {
      var next = null;
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = buttons[(index + 1) % buttons.length];
      else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = buttons[(index + buttons.length - 1) % buttons.length];
      else if (event.key === 'Home') next = buttons[0];
      else if (event.key === 'End') next = buttons[buttons.length - 1];
      if (!next) return;
      event.preventDefault();
      choose(next, true);
    });
  });
});
