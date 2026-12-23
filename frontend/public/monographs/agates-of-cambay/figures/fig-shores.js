BP.figure('fig-shores', function (fig, kit) {
  'use strict';
  function pick(bar, choose) {
    var list = Array.prototype.slice.call(bar.querySelectorAll('button'));
    function only(target) { list.forEach(function (one) { one.tabIndex = one === target ? 0 : -1; }); }
    only(list.filter(function (one) { return one.getAttribute('aria-pressed') === 'true'; })[0] || list[0]);
    list.forEach(function (one, index) {
      one.addEventListener('click', function () {
        list.forEach(function (other) { other.setAttribute('aria-pressed', String(other === one)); });
        only(one);
        choose(one.getAttribute('data-c'), one.textContent);
      });
      one.addEventListener('keydown', function (event) {
        var step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
        var next = step ? list[(index + step + list.length) % list.length] : event.key === 'Home' ? list[0] : event.key === 'End' ? list[list.length - 1] : null;
        if (!next) return;
        event.preventDefault();
        only(next);
        next.focus();
      });
    });
    bar.hidden = false;
  }
  var play = fig.querySelector('.play');
  var stage = fig.querySelector('[data-stage]');
  if (!play || !stage) return;
  var ask = play.querySelector('[data-ask]');
  var shores = play.querySelector('[data-shores]');
  var guesses = Array.prototype.slice.call(shores.querySelectorAll('[data-g]'));
  var lines = Array.prototype.slice.call(stage.querySelectorAll('.sh'));
  var cards = Array.prototype.slice.call(fig.querySelectorAll('.beads .card'));
  var now = 'all';
  var misses = 0;
  function show(key) { lines.forEach(function (one) { one.classList.toggle('away', key !== 'all' && one.getAttribute('data-k') !== key); }); }
  function cover(key) { cards.forEach(function (one) { one.classList.toggle('cov', one.getAttribute('data-k') === key); }); }
  function named(key) { return guesses.filter(function (one) { return one.getAttribute('data-g') === key; })[0].textContent; }
  play.hidden = false;
  pick(play.querySelector('[role="toolbar"]'), function (key, name) {
    now = key;
    misses = 0;
    guesses.forEach(function (one) { one.disabled = false; });
    shores.hidden = key === 'all';
    show(key === 'all' ? 'all' : 'none');
    cover(key);
    ask.textContent = key === 'all' ? 'Pick a bead, then guess its shore.' : name;
    kit.say(key === 'all' ? 'Every line is drawn.' : name + '. Which shore was it for?');
  });
  guesses.forEach(function (one) {
    one.addEventListener('click', function () {
      var right = one.getAttribute('data-g') === now;
      if (!right) misses += 1;
      if (!right && misses < 2) {
        one.disabled = true;
        kit.say('Not ' + one.textContent + '. One more try.');
        return;
      }
      show(now);
      cover('');
      shores.hidden = true;
      ask.textContent = named(now);
      kit.say((right ? 'Yes: ' : 'It was ') + named(now) + '. The line is drawn, and the bead’s card has its source.');
    });
  });
});
