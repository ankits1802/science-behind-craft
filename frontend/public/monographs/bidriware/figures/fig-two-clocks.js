BP.figure('fig-two-clocks', function (fig, kit) {
  'use strict';
  var bar = fig.querySelector('[data-acts]');
  var button = bar.querySelector('button');
  button.addEventListener('click', function () {
    var only = fig.classList.toggle('bare');
    button.textContent = only ? 'Bring the stories back' : 'Only what survives';
    kit.say(only ? 'Without the stories the line is empty until about 1580.' : 'Told and found together.');
  });
  bar.hidden = false;
});
