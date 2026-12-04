BP.figure('fig-grain-turn', function (fig, kit) {
  'use strict';
  var bar = fig.querySelector('.gt-keys');
  if (!bar) return;
  var buttons = Array.prototype.slice.call(bar.querySelectorAll('button'));
  var patterns = [fig.querySelector('#fig-grain-turn-bp'), fig.querySelector('#fig-grain-turn-bpf')];
  var bridges = Array.prototype.slice.call(fig.querySelectorAll('.gt-turn .br'));
  var name = fig.querySelector('[data-gt="name"]');
  var needle = fig.querySelector('[data-gt="needle"]');
  var fail = fig.querySelector('.gt-fail');
  var weak = Array.prototype.slice.call(fig.querySelectorAll('.gt-weak'));
  var counts = {};
  ['b-al', 'b-mid', 'b-ac'].forEach(function (band) { counts[band] = fig.querySelector('[data-n="' + band + '"]'); });
  var hub = { x: 44, y: 156, r: 112 };

  function folded(axis, grain) {
    var d = Math.abs(axis - grain) % 180;
    return d > 90 ? 180 - d : d;
  }

  function bandOf(d) {
    if (d <= 11.31) return 'b-al';
    if (d >= 78.69) return 'b-ac';
    return 'b-mid';
  }

  function show(button) {
    var grain = parseFloat(button.getAttribute('data-a'));
    var tally = { 'b-al': 0, 'b-mid': 0, 'b-ac': 0 };
    patterns.forEach(function (pattern) {
      if (pattern) pattern.setAttribute('patternTransform', 'rotate(' + grain + ' 213 -2)');
    });
    bridges.forEach(function (path) {
      var band = bandOf(folded(parseFloat(path.getAttribute('data-ax')), grain));
      tally[band] += 1;
      path.setAttribute('class', 'br ' + band);
    });
    Object.keys(counts).forEach(function (band) { if (counts[band]) counts[band].textContent = String(tally[band]); });
    var across = Math.abs(grain) === 90;
    if (fail) fail.style.visibility = across ? '' : 'hidden';
    weak.forEach(function (text) { text.style.visibility = across ? '' : 'hidden'; });
    if (name) name.textContent = button.getAttribute('data-name');
    if (needle) {
      var turn = Math.abs(grain) * Math.PI / 180;
      var x = hub.x + hub.r * Math.cos(turn);
      var y = hub.y - hub.r * Math.sin(turn);
      needle.setAttribute('d', 'M' + hub.x + ' ' + hub.y + 'L' + x.toFixed(2) + ' ' + y.toFixed(2));
    }
    buttons.forEach(function (other) { other.setAttribute('aria-pressed', String(other === button)); });
    return tally;
  }

  function focusable(target) {
    buttons.forEach(function (button) { button.tabIndex = button === target ? 0 : -1; });
  }

  buttons.forEach(function (button) {
    button.addEventListener('click', function () {
      var tally = show(button);
      focusable(button);
      kit.say(button.getAttribute('data-name') + ': ' + button.getAttribute('data-value') + '. Below, ' + tally['b-al'] + ' bridges have the fibres along them and ' + tally['b-ac'] + ' across them.');
    });
  });

  bar.addEventListener('keydown', function (event) {
    var at = buttons.indexOf(document.activeElement);
    if (at < 0) return;
    var to = at;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') to = (at + 1) % buttons.length;
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') to = (at - 1 + buttons.length) % buttons.length;
    else if (event.key === 'Home') to = 0;
    else if (event.key === 'End') to = buttons.length - 1;
    else return;
    event.preventDefault();
    focusable(buttons[to]);
    buttons[to].focus();
  });

  var pressed = buttons.filter(function (button) { return button.getAttribute('aria-pressed') === 'true'; })[0] || buttons[0];
  focusable(pressed);
  bar.hidden = false;
});
