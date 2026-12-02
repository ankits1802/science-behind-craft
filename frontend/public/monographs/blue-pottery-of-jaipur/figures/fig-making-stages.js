BP.figure('fig-making-stages', function (fig, kit) {
  'use strict';
  var STEP = 2800;
  var draw = fig.querySelector('.pl-draw');
  var card = fig.querySelector('.pl-card');
  var kicker = card.querySelector('[data-k]');
  var name = card.querySelector('[data-h]');
  var after = card.querySelector('[data-a]');
  var play = fig.querySelector('[data-play]');
  var playText = fig.querySelector('[data-play-t]');
  var status = fig.querySelector('[data-fig-status]');
  var ribbon = fig.querySelector('.pl-rib');
  var steps = Array.prototype.slice.call(ribbon.querySelectorAll('[data-go]'));
  var panels = Array.prototype.slice.call(fig.querySelectorAll('.pl-st .st'));
  var total = panels.length;
  var at = total;
  var playing = false;
  var visible = false;
  var started = false;
  var timer = null;

  function heading(n) { return panels[n - 1].querySelector('[data-name]'); }

  function label(n) {
    var h = heading(n).cloneNode(true);
    var sub = h.querySelector('span');
    var subText = sub ? sub.textContent : '';
    if (sub) sub.parentNode.removeChild(sub);
    return 'Stage ' + n + ' of ' + total + ', ' + h.textContent.trim() + (subText ? ': ' + subText.trim() : '') + '.';
  }

  function keepInView(button) {
    var box = ribbon.getBoundingClientRect();
    var own = button.getBoundingClientRect();
    if (own.left < box.left) ribbon.scrollLeft += own.left - box.left - 8;
    else if (own.right > box.right) ribbon.scrollLeft += own.right - box.right + 8;
  }

  function show(n) {
    at = n;
    draw.setAttribute('data-at', String(n));
    panels.forEach(function (panel, index) { panel.classList.toggle('is-on', index === n - 1); });
    steps.forEach(function (step, index) {
      var on = index === n - 1;
      step.setAttribute('aria-pressed', String(on));
      step.tabIndex = on ? 0 : -1;
    });
    kicker.textContent = String(n);
    name.innerHTML = heading(n).innerHTML;
    after.textContent = panels[n - 1].getAttribute('data-after') || '';
    keepInView(steps[n - 1]);
  }

  function holdCard() {
    var shown = at;
    var tallest = 0;
    card.style.minHeight = '';
    for (var n = 1; n <= total; n += 1) {
      name.innerHTML = heading(n).innerHTML;
      after.textContent = panels[n - 1].getAttribute('data-after') || '';
      tallest = Math.max(tallest, card.offsetHeight);
    }
    show(shown);
    card.style.minHeight = tallest + 'px';
  }

  function schedule() {
    if (timer) { clearTimeout(timer); timer = null; }
    if (playing && visible && !kit.reduced()) timer = setTimeout(advance, STEP);
  }

  function advance() {
    timer = null;
    show(at === total ? 1 : at + 1);
    status.setAttribute('aria-live', 'off');
    kit.say(label(at));
    schedule();
  }

  function setPlaying(on) {
    playing = on;
    play.setAttribute('aria-pressed', String(on));
    playText.textContent = on ? 'Pause' : 'Play';
    status.setAttribute('aria-live', on ? 'off' : 'polite');
    schedule();
  }

  function chosen(n) {
    show(n);
    status.setAttribute('aria-live', 'polite');
    kit.say(label(n));
    schedule();
  }

  play.addEventListener('click', function () {
    if (kit.reduced()) {
      chosen(at === total ? 1 : at + 1);
      return;
    }
    if (playing) {
      setPlaying(false);
      kit.say('Paused. ' + label(at));
    } else {
      setPlaying(true);
    }
  });

  steps.forEach(function (step, index) {
    step.addEventListener('click', function () { chosen(index + 1); });
    step.addEventListener('keydown', function (event) {
      var last = steps.length - 1;
      var next = { ArrowRight: index === last ? 0 : index + 1, ArrowDown: index === last ? 0 : index + 1, ArrowLeft: index === 0 ? last : index - 1, ArrowUp: index === 0 ? last : index - 1, Home: 0, End: last }[event.key];
      if (next === undefined) return;
      event.preventDefault();
      chosen(next + 1);
      steps[next].focus();
    });
  });

  holdCard();
  var width = fig.clientWidth;
  window.addEventListener('resize', function () {
    if (fig.clientWidth === width) return;
    width = fig.clientWidth;
    holdCard();
  });

  kit.seen(function (inView) {
    visible = inView;
    if (inView && !started && !kit.reduced()) {
      started = true;
      show(1);
      setPlaying(true);
      return;
    }
    schedule();
  });

  kit.onMotion(function () {
    if (kit.reduced()) {
      if (playing) setPlaying(false);
      show(total);
    } else {
      schedule();
    }
  });
});
