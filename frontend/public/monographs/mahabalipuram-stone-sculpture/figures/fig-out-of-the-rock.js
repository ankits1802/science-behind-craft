BP.figure('fig-out-of-the-rock', function (fig, kit) {
  'use strict';
  function all(selector) { return Array.prototype.slice.call(fig.querySelectorAll(selector)); }
  var slide = fig.querySelector('.or-slide');
  var input = slide.querySelector('input');
  var body = fig.querySelector('.or-body');
  var hid = fig.querySelector('.or-hid');
  var word = fig.querySelector('.or-say');
  var cards = all('.or-three > div');
  function paint() {
    var out = Number(input.value);
    var shift = 'translate(0 ' + (50 - out * 0.99).toFixed(1) + ')';
    var kind = out >= 95 ? 'free' : out >= 35 && out <= 65 ? 'half' : out >= 8 && out <= 22 ? 'flat' : '';
    body.setAttribute('transform', shift);
    hid.setAttribute('transform', shift);
    cards.forEach(function (card) { card.classList.toggle('on', card.getAttribute('data-k') === kind); });
    word.textContent = kind === 'free' ? 'Clear of the rock, air on every side: Chitram.' : kind === 'half' ? 'Half out, half rock: Arthachitram, a relief.' : kind === 'flat' ? 'Hardly off the wall, one view only: Chitra Basam.' : out < 8 ? 'All rock. Nothing has a name yet.' : 'Between two names: the journal gives none here.';
    input.setAttribute('aria-valuetext', word.textContent);
  }
  slide.hidden = false;
  input.addEventListener('input', paint);
  paint();
});
