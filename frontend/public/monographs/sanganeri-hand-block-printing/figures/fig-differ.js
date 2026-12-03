BP.figure('fig-differ', function (fig, kit) {
  'use strict';
  var bar = fig.querySelector('.fig-key');
  if (!bar) return;
  var buttons = Array.prototype.slice.call(bar.querySelectorAll('button[data-group]'));
  var cards = Array.prototype.slice.call(fig.querySelectorAll('.dr-card'));
  var board = fig.querySelector('.dr-board');
  var wide = window.matchMedia ? window.matchMedia('(min-width: 1024px)') : null;
  var unit = 4;
  var lastWidth = -1;
  var pending = false;

  function lay() {
    if (!board) return;
    if (!wide || !wide.matches) { board.classList.remove('is-laid'); return; }
    board.classList.add('is-laid');
    var gap = parseFloat(window.getComputedStyle(board).columnGap) || 24;
    var shown = cards.filter(function (card) { return !card.hasAttribute('hidden'); });
    shown.forEach(function (card) {
      card.style.removeProperty('--dr-col');
      card.style.removeProperty('--dr-row');
      card.style.removeProperty('--dr-span');
    });
    var heights = shown.map(function (card) { return card.getBoundingClientRect().height; });
    var tops = [0, 0];
    shown.forEach(function (card, index) {
      var span = Math.ceil((heights[index] + gap) / unit);
      var col = tops[1] < tops[0] ? 1 : 0;
      card.style.setProperty('--dr-col', String(col + 1));
      card.style.setProperty('--dr-row', String(tops[col] + 1));
      card.style.setProperty('--dr-span', String(span));
      tops[col] += span;
    });
    lastWidth = board.getBoundingClientRect().width;
  }

  function relay() {
    if (pending) return;
    pending = true;
    window.requestAnimationFrame(function () {
      pending = false;
      if (board && Math.abs(board.getBoundingClientRect().width - lastWidth) > 0.5) lay();
    });
  }

  function labelOf(button) {
    return button.firstChild && button.firstChild.nodeType === 3 ? button.firstChild.textContent.trim() : button.textContent.trim();
  }

  function show(group, button) {
    var shown = 0;
    buttons.forEach(function (other) { other.setAttribute('aria-pressed', String(other === button)); });
    cards.forEach(function (card) {
      var on = group === 'all' || card.getAttribute('data-group') === group;
      if (on) { card.removeAttribute('hidden'); shown += 1; } else card.setAttribute('hidden', '');
    });
    lay();
    var noun = shown === 1 ? 'disagreement' : 'disagreements';
    kit.say(group === 'all' ? 'All ' + shown + ' ' + noun + ' shown.' : shown + ' ' + noun + ' on ' + labelOf(button).toLowerCase() + '.');
  }

  function focusAt(index) {
    var next = buttons[(index + buttons.length) % buttons.length];
    buttons.forEach(function (button) { button.tabIndex = button === next ? 0 : -1; });
    next.focus();
  }

  buttons.forEach(function (button, index) {
    button.tabIndex = index === 0 ? 0 : -1;
    button.addEventListener('click', function () {
      buttons.forEach(function (other) { other.tabIndex = other === button ? 0 : -1; });
      show(button.getAttribute('data-group'), button);
    });
    button.addEventListener('keydown', function (event) {
      var at = buttons.indexOf(button);
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') { event.preventDefault(); focusAt(at + 1); }
      else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') { event.preventDefault(); focusAt(at - 1); }
      else if (event.key === 'Home') { event.preventDefault(); focusAt(0); }
      else if (event.key === 'End') { event.preventDefault(); focusAt(buttons.length - 1); }
    });
  });

  lay();
  window.addEventListener('resize', relay);
  if (wide && wide.addEventListener) wide.addEventListener('change', lay);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(lay);
});
