BP.figure('fig-air-ttz', function (fig, kit) {
  'use strict';
  var stage = fig.querySelector('[data-stage]');
  var bar = fig.querySelector('.fig-key[role="toolbar"]');
  if (!stage || !bar) return;
  var buttons = Array.prototype.slice.call(bar.querySelectorAll('button'));
  var words = {
    "before": "Before the judgment, 1978 to 1996: the committee's directions from the Taj, the refinery, the zone declared.",
    "judgment": "30 December 1996: 292 industries in Agra to change to natural gas, or stop coal and move.",
    "after": "After it: the monitoring station, the zone's authority, and the bans of 2015 and since."
  };
  bar.hidden = false;
  var current = buttons.filter(function (b) { return b.getAttribute('aria-pressed') === 'true'; })[0] || buttons[0];
  buttons.forEach(function (button) { button.tabIndex = button === current ? 0 : -1; });
  function choose(button, focus) {
    var key = button.getAttribute('data-p');
    var on = button.getAttribute('aria-pressed') !== 'true';
    buttons.forEach(function (other) {
      other.setAttribute('aria-pressed', String(on && other === button));
      other.tabIndex = other === button ? 0 : -1;
    });
    if (on) stage.setAttribute('data-on', key); else stage.removeAttribute('data-on');
    if (focus) button.focus();
    kit.say(on ? words[key] : "The whole docket shown, 1978 to 2015.");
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
      buttons.forEach(function (other) { other.tabIndex = other === next ? 0 : -1; });
      next.focus();
    });
  });
});
