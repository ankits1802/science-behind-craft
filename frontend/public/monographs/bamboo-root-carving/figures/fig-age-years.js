BP.figure('fig-age-years', function (fig, kit) {
  'use strict';
  var bar = fig.querySelector('.fig-key[role="toolbar"]');
  if (!bar) return;
  var buttons = Array.prototype.slice.call(bar.querySelectorAll('button'));
  var words = [
    'One band: its first year, in which the culm reaches its full height and girth within 80 to 110 days.',
    'Two bands: its second year.',
    'Three bands: its third year.',
    'Four bands: its fourth year, in which the culm matures, at peak strength.',
    'Five bands: its fifth year.',
    'Six bands: past its fifth year, when the culm becomes increasingly brittle and weak.'
  ];
  bar.hidden = false;
  buttons.forEach(function (button, index) { button.tabIndex = index === 3 ? 0 : -1; });
  function choose(button) {
    var year = button.getAttribute('data-c');
    var on = button.getAttribute('aria-pressed') !== 'true';
    buttons.forEach(function (other) {
      other.setAttribute('aria-pressed', String(on && other === button));
      other.tabIndex = other === button ? 0 : -1;
    });
    fig.setAttribute('data-n', on ? year : '4');
    kit.say(on ? words[Number(year) - 1] : 'Four bands: its fourth year, as drawn at rest.');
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
