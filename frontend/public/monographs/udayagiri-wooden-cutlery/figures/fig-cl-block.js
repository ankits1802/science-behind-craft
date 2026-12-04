BP.figure('fig-cl-block', function (fig, kit) {
  'use strict';
  var bar = fig.querySelector('.fig-key');
  if (!bar) return;
  var buttons = Array.prototype.slice.call(bar.querySelectorAll('button'));
  var marked = Array.prototype.slice.call(fig.querySelectorAll('svg [data-f], .lenses > [data-f]'));
  var told = {
    x: 'End grain, the cross-section: rings as arcs, rays fanning across them, pores as small openings.',
    r: 'Radial face: the same rings as stripes along the block, rays as short flecks across them.',
    t: 'Tangential face: the rings as a few broad bands, rays as small spindles.'
  };
  var shown = '';

  function show(key) {
    shown = key;
    buttons.forEach(function (button) { button.setAttribute('aria-pressed', String(button.getAttribute('data-f') === key)); });
    marked.forEach(function (el) { el.classList.toggle('on', key !== '' && el.getAttribute('data-f') === key); });
    if (key) fig.setAttribute('data-face', key);
    else fig.removeAttribute('data-face');
  }

  function focusable(target) {
    buttons.forEach(function (button) { button.tabIndex = button === target ? 0 : -1; });
  }

  buttons.forEach(function (button) {
    button.addEventListener('click', function () {
      var key = button.getAttribute('data-f');
      var next = shown === key ? '' : key;
      show(next);
      focusable(button);
      kit.say(next ? told[next] : 'All three faces shown.');
    });
  });

  bar.addEventListener('keydown', function (event) {
    var at = buttons.indexOf(document.activeElement);
    if (at < 0) return;
    var to = at;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') to = (at + 1) % buttons.length;
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') to = (at - 1 + buttons.length) % buttons.length;
    else if (event.key === 'Home') to = 0;
    else if (event.key === 'End') to = buttons.length - 1;
    else if (event.key === 'Escape') { show(''); kit.say('All three faces shown.'); return; }
    else return;
    event.preventDefault();
    focusable(buttons[to]);
    buttons[to].focus();
  });

  focusable(buttons[0]);
  bar.hidden = false;
});
