BP.figure('fig-motifs', function (fig, kit) {
  'use strict';
  var box = fig.querySelector('.hb');
  var button = box && box.querySelector('button');
  var list = fig.querySelector('.mt');
  if (!button || !list) return;
  button.addEventListener('click', function () {
    var on = list.classList.toggle('hunting');
    Array.prototype.forEach.call(list.children, function (one) { one.classList.remove('is-found'); });
    button.setAttribute('aria-pressed', on ? 'true' : 'false');
    button.textContent = on ? 'Show every outline' : 'Hide the outlines and hunt';
    kit.say(on ? 'Outlines hidden. Tap each photograph where you see its motif.' : 'Outlines shown.');
  });
  list.addEventListener('click', function (event) {
    var hit = event.target.closest && event.target.closest('.hf');
    if (!hit || !list.classList.contains('hunting')) return;
    hit.closest('li').classList.add('is-found');
    kit.say('Found: ' + hit.getAttribute('data-n') + '.');
  });
  box.hidden = false;
});
