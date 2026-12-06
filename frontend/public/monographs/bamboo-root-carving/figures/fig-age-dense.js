BP.figure('fig-age-dense', function (fig, kit) {
  'use strict';
  var bar = fig.querySelector('.fig-key[role="toolbar"]');
  if (!bar) return;
  var buttons = Array.prototype.slice.call(bar.querySelectorAll('button'));
  var values = ["Dry wood 428 grams in the litre, from a basic density of 428.00 kg/m³; water 56.86%, hot-water solubles 6.84%, ash 3.80%.", "Dry wood 442 grams; water 51.46%, hot-water solubles 5.45%, ash 3.50%.", "Dry wood 466 grams; water 48.35%, hot-water solubles 4.59%, ash 3.20%: the toolkit’s minimum age.", "Dry wood 472 grams; water 46.78%, hot-water solubles 2.68%, ash 2.80%.", "Dry wood 480.9 grams; water 45.01%, hot-water solubles 2.13%, ash 1.40%."];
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
