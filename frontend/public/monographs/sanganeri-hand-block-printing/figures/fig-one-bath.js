BP.figure('fig-one-bath', function (fig, kit) {
  'use strict';
  var svg = fig.querySelector('.ob-svg');
  var controls = fig.querySelector('.ob-controls');
  var bar = fig.querySelector('[role="toolbar"]');
  var buttons = Array.prototype.slice.call(bar.querySelectorAll('button'));
  var range = fig.querySelector('input[type="range"]');
  var clip = svg.querySelector('.ob-sunclip');
  var front = svg.querySelector('.ob-front');
  var labelBath = svg.querySelector('.ob-l-bath');
  var labelSun = svg.querySelector('.ob-l-sun');
  var LEFT = 4;
  var WIDTH = 320;
  var SAID = {
    printed: 'Printed: the ground harda cream, the iron outline already black, the alum filler only faintly ochre.',
    bath: 'Out of the bath: the whole ground tinged, the alum red, the iron black.',
    sun: 'After the sun: the whole ground white, the red and the black as they were.',
    split: 'Both halves: the bath’s tinge on the left of the front, the sun’s white on the right.'
  };

  function place(value) {
    var x = LEFT + WIDTH * (100 - value) / 100;
    var move = 'translate(' + x.toFixed(1) + ' 0)';
    clip.setAttribute('transform', move);
    front.setAttribute('transform', move);
    var bathWidth = x - LEFT;
    var sunWidth = LEFT + WIDTH - x;
    labelBath.setAttribute('x', (LEFT + bathWidth / 2).toFixed(1));
    labelSun.setAttribute('x', (x + sunWidth / 2).toFixed(1));
    labelBath.style.visibility = bathWidth < 120 ? 'hidden' : '';
    labelSun.style.visibility = sunWidth < 104 ? 'hidden' : '';
  }

  function show(state) {
    svg.setAttribute('data-state', state);
    buttons.forEach(function (button) {
      button.setAttribute('aria-pressed', String(button.getAttribute('data-state') === state));
    });
  }

  function focusable(target) {
    buttons.forEach(function (button) { button.tabIndex = button === target ? 0 : -1; });
  }

  buttons.forEach(function (button) {
    button.addEventListener('click', function () {
      var state = button.getAttribute('data-state');
      var next = svg.getAttribute('data-state') === state ? 'split' : state;
      show(next);
      focusable(button);
      kit.say(SAID[next]);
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

  range.addEventListener('input', function () {
    if (svg.getAttribute('data-state') !== 'split') show('split');
    place(Number(range.value));
  });
  range.addEventListener('change', function () {
    var value = Number(range.value);
    kit.say(value >= 100 ? SAID.sun : value <= 0 ? SAID.bath : 'The sun has cleared ' + value + ' per cent of the cloth: left of the front the bath’s tinge, right of it the white; the red and the black the same on both sides.');
  });

  focusable(buttons[0]);
  place(Number(range.value));
  controls.hidden = false;
});
