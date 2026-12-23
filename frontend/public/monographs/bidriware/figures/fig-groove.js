BP.figure('fig-groove', function (fig, kit) {
  'use strict';
  var bar = fig.querySelector('[data-acts]');
  var shapes = Array.prototype.slice.call(fig.querySelectorAll('[data-blow]'));
  var at = 3;
  function show(next) { at = next; shapes.forEach(function (one, index) { one.toggleAttribute('hidden', index !== at); }); }
  bar.addEventListener('click', function (event) {
    var button = event.target.closest('[data-a]');
    if (!button) return;
    if (button.getAttribute('data-a') === 'again') { show(0); kit.say('A round wire sits on the mouth of the groove. Strike it.'); return; }
    if (at === 3) show(0);
    show(at + 1);
    kit.say(at === 3 ? 'Blow 3: the groove is full, and silver stands a little above the face.' : 'Blow ' + at + ': the wire flattens and goes in.');
  });
  bar.hidden = false;
});
