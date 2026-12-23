BP.figure('fig-forge', function (fig, kit) {
  'use strict';
  function all(selector) { return Array.prototype.slice.call(fig.querySelectorAll(selector)); }
  var act = fig.querySelector('.fo-act');
  var button = act.querySelector('button');
  var day = act.querySelector('.fo-day');
  var three = fig.querySelector('.fo-three');
  var length = 7;
  var days = 0;
  function rod(size) {
    var long = size * 15;
    var wide = 9 + size;
    var top = 128 - wide / 2;
    return '<path class="fo-iron one" d="M112 ' + top + 'H' + (112 + long - wide * 0.9) + 'L' + (112 + long) + ' 128L' + (112 + long - wide * 0.9) + ' ' + (top + wide) + 'H112Z"/>';
  }
  act.hidden = false;
  button.addEventListener('click', function () {
    if (length <= 3) { length = 7; days = 0; } else { length -= 0.5; days += 1; }
    three.innerHTML = rod(length);
    var words = !days ? 'A new chisel, 7 inches.' : length > 5 ? 'Turn ' + days + ': blunt, back to the fire, a little shorter.' : length > 3 ? 'Turn ' + days + ': short enough now to pass for a tharaipattu uli.' : 'Turn ' + days + ': 3 inches. Time to cut a new rod.';
    day.textContent = words;
    kit.say(words);
    button.textContent = length <= 3 ? 'Cut a new rod' : 'A day’s strikes';
  });
});
