BP.figure('fig-bath', function (fig, kit) {
  'use strict';
  function pick(bar, choose) {
    var list = Array.prototype.slice.call(bar.querySelectorAll('button'));
    function focusable(target) { list.forEach(function (one) { one.tabIndex = one === target ? 0 : -1; }); }
    function press(key) {
      list.forEach(function (one) { one.setAttribute('aria-pressed', String(one.getAttribute('data-c') === key)); });
      focusable(list.filter(function (one) { return one.getAttribute('data-c') === key; })[0] || list[0]);
    }
    focusable(list.filter(function (one) { return one.getAttribute('aria-pressed') === 'true'; })[0] || list[0]);
    list.forEach(function (one, index) {
      one.addEventListener('click', function () { press(one.getAttribute('data-c')); choose(one.getAttribute('data-c')); });
      one.addEventListener('keydown', function (event) {
        var step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
        var next = step ? list[(index + step + list.length) % list.length] : event.key === 'Home' ? list[0] : event.key === 'End' ? list[list.length - 1] : null;
        if (!next) return;
        event.preventDefault();
        focusable(next);
        next.focus();
      });
    });
    bar.hidden = false;
    return press;
  }
  var play = fig.querySelector('.bt-play');
  var guess = fig.querySelector('.bt-guess');
  var metals = fig.querySelector('[data-bar="metal"]');
  var guesses = fig.querySelector('[data-bar="guess"]');
  if (!play || !guess || !metals || !guesses) return;
  var TRUTH = { zinc: 'pale', alloy: 'black', brass: 'same', silver: 'same' };
  var SAID = {
    zinc: 'pure zinc comes out whitish grey, not black.',
    alloy: 'zinc with 2 to 10 per cent copper comes out black, and the silver set in it stays bright.',
    brass: 'brass comes out as it went in.',
    silver: 'silver comes out keeping its colour.'
  };
  var current = '';
  var timer = 0;
  function strips() { return Array.prototype.slice.call(fig.querySelectorAll('.st')); }
  function set(state) {
    strips().forEach(function (one) {
      if (one.getAttribute('data-m') === current && state) one.setAttribute('data-state', state);
      else one.removeAttribute('data-state');
    });
  }
  pick(metals, function (key) {
    clearTimeout(timer);
    current = key;
    set('bare');
    clearGuess('');
    kit.say('The strip is out of the bath and clean. What will the bath do to it?');
  });
  var clearGuess = pick(guesses, function (key) {
    clearTimeout(timer);
    if (!current) { clearGuess(''); kit.say('Lift a strip out first.'); return; }
    var lead = key === TRUTH[current] ? 'Yes: ' : 'No: ';
    function finish() { set('done'); kit.say(lead + SAID[current]); }
    if (kit.reduced()) { finish(); return; }
    set('under');
    timer = setTimeout(finish, 1100);
  });
  play.hidden = false;
});
