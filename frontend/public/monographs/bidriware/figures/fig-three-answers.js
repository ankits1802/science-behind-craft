BP.figure('fig-three-answers', function (fig, kit) {
  'use strict';
  var box = fig.querySelector('.ta-aim');
  var range = fig.querySelector('.ta-aim input');
  var hit = fig.querySelector('.hit');
  if (!box || !range || !hit) return;
  function lines(name, list) {
    var paths = fig.querySelectorAll('[data-p="' + name + '"] path');
    list.forEach(function (d, index) { paths[index].setAttribute('d', d); });
  }
  function show(value) {
    var x = 30 + value * 2.68;
    var lean = value < 50 ? 1 : -1;
    var from = x - lean * 64;
    lines('fine', ['M' + from + ' 8L' + x + ' 122', 'M' + x + ' 122L' + (x + lean * 22) + ' 160', 'M' + (x + lean * 22) + ' 160L' + (x + lean * 36) + ' 186']);
    lines('needle', ['M' + from + ' 8L' + x + ' 128', 'M' + x + ' 128l' + -22 * lean + ' 22l' + 26 * lean + ' 14', 'M' + (x + 4 * lean) + ' 164l' + -14 * lean + ' 14l' + 18 * lean + ' 10']);
    lines('grain', ['M' + from + ' 8L' + (x - 2 * lean) + ' 126']);
    hit.setAttribute('x', x - 2 * lean - 13);
    range.setAttribute('aria-valuetext', value < 34 ? 'Beam at the left' : value > 66 ? 'Beam at the right' : 'Beam in the middle');
  }
  range.addEventListener('input', function () { show(Number(range.value)); });
  range.addEventListener('change', function () { kit.say('In every panel the beam is lost in the skin, each time for another reason. The black looks the same, which is why looking alone cannot choose.'); });
  box.hidden = false;
});
