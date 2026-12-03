BP.figure('fig-printed-through', function (fig, kit) {
  'use strict';
  var svg = fig.querySelector('.pt-svg');
  var seg = fig.querySelector('.pt-seg');
  var buttons = Array.prototype.slice.call(seg.querySelectorAll('button'));
  var SAID = {
    day0: 'Just printed: the paste lies on the face of the threads.',
    aged: 'Aged three to four days: the paste has gone into the threads and shows on the back.'
  };
  buttons.forEach(function (button) {
    button.addEventListener('click', function () {
      var day = button.getAttribute('data-day');
      svg.setAttribute('data-day', day);
      buttons.forEach(function (other) { other.setAttribute('aria-pressed', String(other === button)); });
      kit.say(SAID[day]);
    });
  });
  seg.hidden = false;
});
