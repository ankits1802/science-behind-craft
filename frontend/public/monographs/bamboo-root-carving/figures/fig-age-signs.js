BP.figure('fig-age-signs', function (fig, kit) {
  'use strict';
  var bar = fig.querySelector('.fig-key[role="toolbar"]');
  if (!bar) return;
  var buttons = Array.prototype.slice.call(bar.querySelectorAll('button'));
  var rows = Array.prototype.slice.call(fig.querySelectorAll('.ag-key li[data-k]'));
  var words = {
    c: 'Colour: whitish when young, darker when ready.',
    s: 'Surface: fibrous when young; smooth, with no outer roughness, when ready.',
    r: 'Roots: they become thinner as the root matures.',
    h: 'Shoots: thick roots on both sides where new shoots emerge, and new bamboo grown from the root.'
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
    if (on) fig.setAttribute('data-on', key); else fig.removeAttribute('data-on');
    rows.forEach(function (row) { row.classList.toggle('on', on && row.getAttribute('data-k').split(' ').indexOf(key) >= 0); });
    kit.say(on ? words[key] : 'All four signs shown.');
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
