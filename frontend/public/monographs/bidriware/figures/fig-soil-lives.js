BP.figure('fig-soil-lives', function (fig, kit) {
  'use strict';
  var box = fig.querySelector('.sl-b');
  var button = fig.querySelector('[data-go]');
  var pieces = Array.prototype.slice.call(fig.querySelectorAll('.pc'));
  if (!box || !button || !pieces.length) return;
  var next = pieces.length;
  var SAID = ['The first piece is black.', 'The second, from the same earth, is black.', 'The third is black. The earth may stop here.', 'A fourth, perhaps: three to four times, the study says.', 'By now the earth is spent. Fresh earth has to be fetched.'];
  button.addEventListener('click', function () {
    if (next >= pieces.length) {
      next = 0;
      pieces.forEach(function (one) { one.classList.add('is-raw'); });
      button.textContent = 'Dip the next piece';
      kit.say('Fresh earth, and five pale pieces.');
      return;
    }
    pieces[next].classList.remove('is-raw');
    kit.say(SAID[next]);
    next += 1;
    if (next >= pieces.length) button.textContent = 'Start with fresh earth';
  });
  box.hidden = false;
});
