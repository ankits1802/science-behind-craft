BP.figure('fig-gr-hank', function (fig, kit) {
  'use strict';
  var svg = fig.querySelector('.fig-body svg');
  var buttons = Array.prototype.slice.call(fig.querySelectorAll('.seg button'));
  var now = svg && svg.querySelector('[data-now]');
  var grain = svg && svg.querySelector('[data-sgrain]');
  var label = svg && svg.querySelector('[data-slope]');
  if (!svg || !now || !grain || !label || !buttons.length) return;
  var X0 = 46, X1 = 310, Y0 = 214, Y1 = 26, Q = 0.1, N = 1.5;
  function keep(deg) {
    var t = deg * Math.PI / 180;
    return Q / (Math.pow(Math.sin(t), N) + Q * Math.pow(Math.cos(t), N));
  }
  function x(deg) { return X0 + (X1 - X0) * deg / 90; }
  function y(v) { return Y0 - (Y0 - Y1) * v; }
  function show(b, focus) {
    var deg = Number(b.getAttribute('data-deg'));
    now.setAttribute('transform', 'translate(' + x(deg).toFixed(1) + ' ' + y(keep(deg)).toFixed(1) + ')');
    grain.setAttribute('transform', 'rotate(' + deg + ' 253 51)');
    label.textContent = deg === 0 ? 'grain along' : deg === 90 ? 'grain across' : 'grain ' + b.textContent;
    buttons.forEach(function (o) {
      var on = o === b;
      o.setAttribute('aria-pressed', String(on));
      o.tabIndex = on ? 0 : -1;
      if (on && focus) o.focus();
    });
    kit.say(b.getAttribute('data-say') || b.textContent);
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
