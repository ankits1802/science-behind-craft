BP.figure('fig-differ', function (fig, kit) {
  'use strict';
  var bar = fig.querySelector('.fig-key');
  var board = fig.querySelector('.dr-board');
  if (!bar || !board) return;
  var buttons = Array.prototype.slice.call(bar.querySelectorAll('button[data-group]'));
  var cards = Array.prototype.slice.call(fig.querySelectorAll('.dr-card'));
  var folds = Array.prototype.slice.call(fig.querySelectorAll('.dr-more'));
  var wide = window.matchMedia ? window.matchMedia('(min-width: 1024px)') : null;
  var pending = 0;

  function isWide() { return !!(wide && wide.matches); }

  function unstack() {
    board.classList.remove('dr-mason');
    cards.forEach(function (card) { card.style.gridColumn = ''; card.style.gridRow = ''; });
  }

  function stack() {
    if (!isWide()) { unstack(); return; }
    board.classList.add('dr-mason');
    cards.forEach(function (card) { card.style.gridColumn = ''; card.style.gridRow = ''; });
    var gap = parseFloat(getComputedStyle(board).columnGap) || 24;
    var heights = [0, 0];
    var spans = cards.map(function (card) {
      return card.hasAttribute('hidden') ? 0 : Math.ceil(card.getBoundingClientRect().height + gap);
    });
    cards.forEach(function (card, index) {
      if (!spans[index]) return;
      var col = heights[0] <= heights[1] ? 0 : 1;
      card.style.gridColumn = String(col + 1);
      card.style.gridRow = (heights[col] + 1) + ' / span ' + spans[index];
      heights[col] += spans[index];
    });
  }

  function later() {
    if (pending) return;
    pending = window.requestAnimationFrame(function () { pending = 0; stack(); });
  }

  function openFolds() {
    if (isWide()) folds.forEach(function (fold) { fold.open = true; });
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
    stack();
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

  folds.forEach(function (fold) { fold.addEventListener('toggle', later); });
  if (wide) {
    var onChange = function () { openFolds(); stack(); };
    if (wide.addEventListener) wide.addEventListener('change', onChange); else if (wide.addListener) wide.addListener(onChange);
  }
  if ('ResizeObserver' in window) {
    var lastWidth = 0;
    new ResizeObserver(function (entries) {
      var width = Math.round(entries[0].contentRect.width);
      if (width !== lastWidth) { lastWidth = width; later(); }
    }).observe(board);
  }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(later);
  window.addEventListener('beforeprint', unstack);
  window.addEventListener('afterprint', stack);
  openFolds();
  stack();
});
