BP.figure('fig-chevron', function (fig, kit) {
  'use strict';
  var bar = fig.querySelector('[data-acts]');
  var button = bar.querySelector('button');
  button.addEventListener('click', function () {
    var off = fig.classList.toggle('plain');
    button.textContent = off ? 'Draw the lines' : 'Hide the lines';
    kit.say(off ? 'The tile and the silver alone.' : 'One edge of each band, drawn on both.');
  });
  bar.hidden = false;
});
