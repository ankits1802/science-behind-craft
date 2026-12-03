BP.figure('fig-who-makes', function (fig, kit) {
  'use strict';
  var bar = fig.querySelector('.fig-key');
  if (!bar) return;
  var buttons = Array.prototype.slice.call(bar.querySelectorAll('button[data-by]'));
  var rows = Array.prototype.slice.call(fig.querySelectorAll('.wm-row'));
  var marks = Array.prototype.slice.call(fig.querySelectorAll('[data-col]'));
  var said = {
    s1: 'The 2010 baseline study names',
    s2: 'Khushboo Bharti names',
    s3: 'The NIFT documentation names',
    s4: 'The India Ceramics Art Foundation names',
    s5: 'Urvashi Dev Rawal names'
  };
  var chosen = null;

  function nameOf(row) {
    var name = row.querySelector('.nm');
    return name ? name.textContent : '';
  }

  function show(key) {
    chosen = key;
    var listed = [];
    buttons.forEach(function (button) {
      button.setAttribute('aria-pressed', String(button.getAttribute('data-by') === key));
    });
    rows.forEach(function (row) {
      var on = !key || row.getAttribute('data-by').split(' ').indexOf(key) >= 0;
      row.classList.toggle('is-dim', !on);
      if (on && key) listed.push(nameOf(row));
    });
    marks.forEach(function (mark) {
      mark.classList.toggle('is-dim', !!key && mark.getAttribute('data-col') !== key);
    });
    kit.say(key ? said[key] + ' ' + listed.join(', ') + '.' : 'Every name is shown.');
  }

  function focusAt(index) {
    var next = buttons[(index + buttons.length) % buttons.length];
    buttons.forEach(function (button) { button.tabIndex = button === next ? 0 : -1; });
    next.focus();
  }

  buttons.forEach(function (button, index) {
    button.tabIndex = index === 0 ? 0 : -1;
    button.addEventListener('click', function () {
      var key = button.getAttribute('data-by');
      buttons.forEach(function (other) { other.tabIndex = other === button ? 0 : -1; });
      show(chosen === key ? null : key);
    });
    button.addEventListener('keydown', function (event) {
      var at = buttons.indexOf(button);
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') { event.preventDefault(); focusAt(at + 1); }
      else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') { event.preventDefault(); focusAt(at - 1); }
      else if (event.key === 'Home') { event.preventDefault(); focusAt(0); }
      else if (event.key === 'End') { event.preventDefault(); focusAt(buttons.length - 1); }
    });
  });
});
