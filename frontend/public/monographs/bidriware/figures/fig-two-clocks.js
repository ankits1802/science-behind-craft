BP.figure('fig-two-clocks', function (fig, kit) {
  'use strict';
  var bar = fig.querySelector('[data-acts]');
  var button = bar.querySelector('button');
  var wide = fig.querySelector('.v-w');
  button.addEventListener('click', function () {
    var only = fig.classList.toggle('bare');
    wide.setAttribute('viewBox', only ? '0 140 988 204' : '0 0 988 344');
    button.textContent = only ? 'Bring the stories back' : 'Only what survives';
    kit.say(only ? 'Without the stories the line is empty until about 1580.' : 'Told and found together.');
  });
  bar.hidden = false;
});
