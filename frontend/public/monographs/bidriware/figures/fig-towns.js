BP.figure('fig-towns', function (fig, kit) {
  'use strict';
  var bar = fig.querySelector('[data-acts]');
  var button = bar.querySelector('button');
  var cards = Array.prototype.slice.call(fig.querySelectorAll('[data-town]'));
  var right = 0;
  var tried = 0;
  function show(card, hide) {
    card.classList.toggle('hid', hide);
    card.querySelector('.tn-q').hidden = !hide;
    card.querySelector('.tn-t').hidden = hide;
    card.querySelector('.tn-h span').textContent = hide ? 'Which town?' : card.name;
  }
  cards.forEach(function (card) {
    card.name = card.querySelector('.tn-h span').textContent;
    card.querySelector('.tn-q').addEventListener('click', function (event) {
      var pressed = event.target.closest('[data-a]');
      if (!pressed) return;
      var good = pressed.getAttribute('data-a') === card.getAttribute('data-town');
      tried += 1;
      if (good) right += 1;
      show(card, false);
      kit.say((good ? 'Yes, ' : 'No, it is ') + card.name + '. ' + right + ' right of ' + tried + '.');
      if (tried === cards.length) button.textContent = 'Hide the towns and guess';
    });
  });
  button.addEventListener('click', function () {
    var play = button.textContent.indexOf('Hide') === 0;
    right = 0; tried = 0;
    cards.forEach(function (card) { show(card, play); });
    button.textContent = play ? 'Show the towns' : 'Hide the towns and guess';
    kit.say(play ? 'Four pieces, four towns.' : 'All four named.');
  });
  bar.hidden = false;
});
