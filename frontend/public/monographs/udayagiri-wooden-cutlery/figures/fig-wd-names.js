BP.figure('fig-wd-names', function (fig, kit) {
  'use strict';
  var bar = fig.querySelector('.fig-key');
  if (!bar) return;
  var buttons = Array.prototype.slice.call(bar.querySelectorAll('button'));
  var marked = Array.prototype.slice.call(fig.querySelectorAll('svg [data-n], .rows > [data-n]'));
  var told = {
    dev: 'devadari: Lushington’s list records Dēvadāru in Nellore district for Erythroxylum monogynum, which a survey of the Veligonda hills calls devadari; Gamble’s bili devdari and the list’s Dēvadāru and Dēvadāruvu are also names of other trees.',
    bik: 'bikki: Lushington’s list records Bikki in Nellore district for three Gardenias, G. latifolia, G. gummifera and G. lucida; Gamble’s yerra bikki is also G. turgida.',
    pal: 'palabarki: Lushington’s list records Pālabaraṉki in Nellore district for Wrightia tinctoria; like names in Gamble’s lists go to Wrightia tomentosa and Holarrhena.',
    neem: 'neem: Gamble’s neem tree, Azadirachta indica, vepa in the Veligonda survey.',
    open: 'nardi, Billa Nardi, kaldi or kalvi, korandi and nadi: no botanical name is given. Naradi in Nellore is Eugenia jambolana, Kaḷivi is Carissa, Korinda in Cuddapah is Pterolobium indicum: like names only. Gamble and Kew’s object 49583 name Carissa for Udayagiri’s spoons.'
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
