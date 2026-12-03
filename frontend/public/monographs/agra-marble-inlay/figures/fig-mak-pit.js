BP.figure('fig-mak-pit', function (fig, kit) {
  'use strict';
  var stage = fig.querySelector('[data-stage]');
  var bar = fig.querySelector('.fig-key[role="toolbar"]');
  if (!stage || !bar) return;
  var buttons = Array.prototype.slice.call(bar.querySelectorAll('button'));
  var rows = Array.prototype.slice.call(fig.querySelectorAll('.mk-ledger li'));
  var words = {
    '1908': '1908: quarries 30 to 75 feet deep, twenty-six of them worked.',
    '1998': '1997-98: rope and bucket, along the strike and dip of the bands; 800 mines and quarry licences.',
    '2014': '2014: quarries 20 to 75 metres deep, blocks lifted out by crane; about 900 mines.'
  };
  bar.hidden = false;
  buttons.forEach(function (button, index) { button.tabIndex = index === 0 ? 0 : -1; });
  function choose(button, focus) {
    var on = button.getAttribute('aria-pressed') !== 'true';
    var key = button.getAttribute('data-p');
    buttons.forEach(function (other) {
      other.setAttribute('aria-pressed', String(on && other === button));
      other.tabIndex = other === button ? 0 : -1;
    });
    if (on) stage.setAttribute('data-on', key); else stage.removeAttribute('data-on');
    rows.forEach(function (row) { row.classList.toggle('is-src', on && row.getAttribute('data-p') === key); });
    if (focus) button.focus();
    kit.say(on ? words[key] : 'All three years shown.');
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
