BP.figure('fig-age-dense', function (fig, kit) {
  'use strict';
  var bar = fig.querySelector('.fig-key[role="toolbar"]');
  if (!bar) return;
  var buttons = Array.prototype.slice.call(bar.querySelectorAll('button'));
  var values = ["Basic density 428.00 kg/m³, lignin 20.60%, holocellulose 66.40%.", "Basic density 442.00 kg/m³, lignin 22.10%, holocellulose 67.80%.", "Basic density 466.00 kg/m³, lignin 22.60%, holocellulose 68.20%.", "Basic density 472.00 kg/m³, lignin 23.50%, holocellulose 68.90%.", "Basic density 480.90 kg/m³, lignin 24.80%, holocellulose 69.60%."];
  bar.hidden = false;
  buttons.forEach(function (button, index) { button.tabIndex = index === 0 ? 0 : -1; });
  function choose(button) {
    var year = button.getAttribute('data-c');
    var on = button.getAttribute('aria-pressed') !== 'true';
    buttons.forEach(function (other) {
      other.setAttribute('aria-pressed', String(on && other === button));
      other.tabIndex = other === button ? 0 : -1;
    });
    if (on) fig.setAttribute('data-yr', year); else fig.removeAttribute('data-yr');
    kit.say(on ? (year === '1' ? 'One year: ' : year + ' years: ') + values[Number(year) - 1] : 'All five ages shown.');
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
