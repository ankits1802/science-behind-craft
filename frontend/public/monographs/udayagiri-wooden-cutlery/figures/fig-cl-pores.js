BP.figure('fig-cl-pores', function (fig, kit) {
  'use strict';
  var bar = fig.querySelector('.fig-key');
  if (!bar) return;
  var buttons = Array.prototype.slice.call(bar.querySelectorAll('button'));
  var marked = Array.prototype.slice.call(fig.querySelectorAll('svg [data-p]'));
  var told = {
    'ery-pores': 'Erythroxylum monogynum: very small, very numerous pores, often in radial strings.',
    'ery-patch': 'Erythroxylum monogynum: pores in patches of lighter tissue.',
    'ery-rays': 'Erythroxylum monogynum: medullary rays short, very fine, uniformly distributed.',
    'wti-pores': 'Wrightia tinctoria: pores scanty, very small, in short radial lines.',
    'wti-rays': 'Wrightia tinctoria: medullary rays extremely fine, numerous.'
  };
  var shown = '';

  function show(key) {
    shown = key;
    buttons.forEach(function (button) { button.setAttribute('aria-pressed', String(button.getAttribute('data-p') === key)); });
    marked.forEach(function (el) { el.classList.toggle('on', key !== '' && el.getAttribute('data-p') === key); });
    if (key) fig.setAttribute('data-pick', key);
    else fig.removeAttribute('data-pick');
  }

  function focusable(target) {
    buttons.forEach(function (button) { button.tabIndex = button === target ? 0 : -1; });
  }

  buttons.forEach(function (button) {
    button.addEventListener('click', function () {
      var key = button.getAttribute('data-p');
      var next = shown === key ? '' : key;
      show(next);
      focusable(button);
      kit.say(next ? told[next] : 'Every feature shown.');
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
    else if (event.key === 'Escape') { show(''); kit.say('Every feature shown.'); return; }
    else return;
    event.preventDefault();
    focusable(buttons[to]);
    buttons[to].focus();
  });

  focusable(buttons[0]);
  bar.hidden = false;
});
