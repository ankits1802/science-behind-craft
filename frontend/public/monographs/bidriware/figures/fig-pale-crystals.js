BP.figure('fig-pale-crystals', function (fig, kit) {
  'use strict';
  var svg = fig.querySelector('svg');
  var box = fig.querySelector('.pc-b');
  var button = box && box.querySelector('button');
  if (!svg || !button) return;
  button.addEventListener('click', function () {
    var whole = svg.getAttribute('data-one') === 'true';
    if (whole) svg.removeAttribute('data-one'); else svg.setAttribute('data-one', 'true');
    button.textContent = whole ? 'Put it back together' : 'Sort the black';
    kit.say(whole ? 'Sorted: white, white, reddish, and almost no black.' : 'Together again they are the black skin. No one crystal in it accounts for the colour.');
  });
  box.hidden = false;
});
