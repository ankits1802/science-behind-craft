BP.figure('fig-162-bays', function (fig, kit) {
  'use strict';
  var sets = Array.prototype.slice.call(fig.querySelectorAll('.bays'));
  var box = fig.querySelector('.walk');
  var range = box.querySelector('input');
  var out = box.querySelector('output');
  box.hidden = false;
  function draw() {
    var count = Number(range.value);
    out.textContent = String(count);
    sets.forEach(function (set) {
      set.setAttribute('data-on', '');
      Array.prototype.forEach.call(set.children, function (bay, index) {
        bay.classList.toggle('lit', index < count);
      });
    });
  }
  range.addEventListener('input', draw);
  range.addEventListener('change', function () { kit.say(range.value + ' of 162 units passed.'); });
});
