BP.figure('fig-wedge-holes', function (fig, kit) {
  'use strict';
  function all(selector) { return Array.prototype.slice.call(fig.querySelectorAll(selector)); }
  function rove(bar) {
    var buttons = Array.prototype.slice.call(bar.querySelectorAll('button'));
    function hold(target) { buttons.forEach(function (button) { button.tabIndex = button === target ? 0 : -1; }); }
    bar.addEventListener('focusin', function (event) { if (buttons.indexOf(event.target) >= 0) hold(event.target); });
    bar.addEventListener('keydown', function (event) {
      var at = buttons.indexOf(document.activeElement);
      var step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
      if (at < 0 || !step) return;
      event.preventDefault();
      buttons[(at + step + buttons.length) % buttons.length].focus();
    });
    hold(buttons[0]);
    bar.hidden = false;
    return buttons;
  }
  var buttons = rove(fig.querySelector('.wh-keys'));
  var sets = all('.wh-set');
  var shown = 'close';
  var driven = 99;
  function paint() {
    sets.forEach(function (set) {
      set.style.display = set.getAttribute('data-set') === shown ? 'inline' : 'none';
      Array.prototype.forEach.call(set.querySelectorAll('.wh-peg'), function (peg) { peg.classList.toggle('out', Number(peg.getAttribute('data-i')) >= driven); });
      Array.prototype.forEach.call(set.querySelectorAll('.wh-crack'), function (crack) { crack.classList.toggle('out', Number(crack.getAttribute('data-i')) >= driven); });
    });
  }
  buttons.forEach(function (button) {
    button.addEventListener('click', function () {
      var key = button.getAttribute('data-k');
      var full = shown === 'far' ? 5 : 10;
      if (key === 'drive') {
        driven = driven >= full ? 1 : driven + 1;
        paint();
        kit.say(driven >= full ? 'The last wedge is in. The crack has run the whole line.' : driven === 1 ? 'The first wedge is in. Nothing has parted yet.' : driven + ' wedges in: the crack has run ' + (driven - 1) + (driven === 2 ? ' gap.' : ' gaps.'));
        return;
      }
      shown = key;
      driven = 99;
      buttons.slice(0, 2).forEach(function (other) { other.setAttribute('aria-pressed', String(other === button)); });
      paint();
      kit.say(key === 'far' ? 'Five holes: between them the crack wanders.' : 'Ten holes: the crack has little room to wander.');
    });
  });
  paint();
});
