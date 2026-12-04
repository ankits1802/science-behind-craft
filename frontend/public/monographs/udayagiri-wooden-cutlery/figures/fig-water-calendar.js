BP.figure('fig-water-calendar', function (fig, kit) {
  'use strict';
  var stage = fig.querySelector('[data-stage]');
  var bar = fig.querySelector('.fig-key[role="toolbar"]');
  if (!stage || !bar) return;
  var buttons = Array.prototype.slice.call(bar.querySelectorAll('button'));
  var words = {
    "art": "Artisans at the workshop: eight days’ rest, then shaping, four days in water changed each morning, four days drying in shade, and a day more in heavy rain.",
    "gi": "The GI application: nearly one week in a dry environment, then the wood is cut into blocks.",
    "dist": "The district’s account: about ten days in a dry place, then soaking, drying again and a binding of jute under a stone.",
    "ctr": "The Centre’s telephone interview: eight to ten days of rest, then cutting, shaping and about four days in water."
  };
  bar.hidden = false;
  buttons.forEach(function (button, index) { button.tabIndex = index === 0 ? 0 : -1; });
  function choose(button) {
    var key = button.getAttribute('data-c');
    var on = button.getAttribute('aria-pressed') !== 'true';
    buttons.forEach(function (other) {
      other.setAttribute('aria-pressed', String(on && other === button));
      other.tabIndex = other === button ? 0 : -1;
    });
    if (on) stage.setAttribute('data-on', key); else stage.removeAttribute('data-on');
    kit.say(on ? words[key] : "All four accounts shown.");
  }
  buttons.forEach(function (button, index) {
    button.addEventListener('click', function () { choose(button); });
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
