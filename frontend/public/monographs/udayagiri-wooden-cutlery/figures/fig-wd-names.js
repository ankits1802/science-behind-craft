BP.figure('fig-wd-names', function (fig, kit) {
  'use strict';
  var bar = fig.querySelector('.fig-key');
  if (!bar) return;
  var buttons = Array.prototype.slice.call(bar.querySelectorAll('button'));
  var marked = Array.prototype.slice.call(fig.querySelectorAll('svg [data-n], .rows > [data-n]'));
  var told = {
    dev: 'devadari: a survey of the Veligonda hills and a paper on its oil give devadari as the local name of Erythroxylum monogynum; Gamble’s Kannada bili devdari is another tree, Dysoxylum glandulosum.',
    bik: 'bikki: the Veligonda survey gives bikki as the local name of Gardenia gummifera; three more Gardenias carry the word in Gamble’s lists.',
    pal: 'palabarki: like names in Gamble’s lists and the Veligonda survey for Wrightia tinctoria, Wrightia tomentosa and Holarrhena.',
    neem: 'neem: Gamble’s neem tree, Azadirachta indica, vepa in the Veligonda survey.',
    open: 'nardi, Billa Nardi, kaldi or kalvi, korandi and nadi: no botanical name is given; Gamble names Carissa carandas and Carissa spinarum as the woods of Udayagiri’s spoons.'
  };
  var shown = '';

  function show(key) {
    shown = key;
    buttons.forEach(function (button) { button.setAttribute('aria-pressed', String(button.getAttribute('data-n') === key)); });
    marked.forEach(function (el) {
      var keys = (el.getAttribute('data-n') || '').split(' ');
      el.classList.toggle('on', key !== '' && keys.indexOf(key) >= 0);
    });
    if (key) fig.setAttribute('data-pick', key);
    else fig.removeAttribute('data-pick');
  }

  function focusable(target) {
    buttons.forEach(function (button) { button.tabIndex = button === target ? 0 : -1; });
  }

  buttons.forEach(function (button) {
    button.addEventListener('click', function () {
      var key = button.getAttribute('data-n');
      var next = shown === key ? '' : key;
      show(next);
      focusable(button);
      kit.say(next ? told[next] : 'Every name and every tree shown.');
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
    else if (event.key === 'Escape') { show(''); kit.say('Every name and every tree shown.'); return; }
    else return;
    event.preventDefault();
    focusable(buttons[to]);
    buttons[to].focus();
  });

  focusable(buttons[0]);
  bar.hidden = false;
});
