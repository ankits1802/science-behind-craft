BP.figure('fig-cut-glue', function (fig, kit) {
  'use strict';
  var bar = fig.querySelector('[data-gl-tools]');
  var now = fig.querySelector('[data-gl-now]');
  var line = fig.querySelector('[data-gl-line]');
  if (!bar) return;
  var buttons = Array.prototype.slice.call(bar.querySelectorAll('button'));
  function words(b) {
    var name = b.querySelector('b');
    var all = b.textContent;
    var who = name ? name.textContent : '';
    return { who: who, what: all.slice(who.length).trim() };
  }
  function show(b, focus) {
    buttons.forEach(function (o) {
      var on = o === b;
      o.setAttribute('aria-pressed', String(on));
      o.tabIndex = on ? 0 : -1;
    });
    if (focus) b.focus();
    var w = words(b);
    if (line) line.setAttribute('data-gl', b.getAttribute('data-gl'));
    if (now) now.textContent = 'Shown: ' + w.who + '’s account. The glue line: ' + w.what;
    kit.say(w.who + ': ' + w.what);
  }
  buttons.forEach(function (b, i) {
    b.addEventListener('click', function () { show(b, false); });
    b.addEventListener('keydown', function (e) {
      var next = null;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = buttons[(i + 1) % buttons.length];
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = buttons[(i + buttons.length - 1) % buttons.length];
      else if (e.key === 'Home') next = buttons[0];
      else if (e.key === 'End') next = buttons[buttons.length - 1];
      if (!next) return;
      e.preventDefault();
      show(next, true);
    });
  });
});
