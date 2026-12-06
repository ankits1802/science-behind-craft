BP.figure('fig-keep-wet', function (fig, kit) {
  'use strict';
  var stage = fig.querySelector('[data-stage]');
  var bar = fig.querySelector('.fig-key[role="toolbar"]');
  if (!stage || !bar) return;
  var buttons = Array.prototype.slice.call(bar.querySelectorAll('button'));
  var words = {
    w1: 'Habit 1: the root comes out of the ground raw and wet; measured, barak’s roots hold 45.60 per cent and its rhizome 56.72, inside the band where fungi grow fastest.',
    w2: 'Habit 2: washed and dried before the design is begun. No study has weighed a root here.',
    w3: 'Habit 3: worked in the sun, the carver says, the raw root takes no fungus. No study has weighed a root here.',
    w4: 'Habit 4: washed and kept indoors until it is carved. No study has weighed a root here.',
    w5: 'Habit 5: a coat of Fevicol and water seals the pores, and the piece dries in the sun.',
    w6: 'Habit 6: varnish, if wanted, lets the piece be washed without moisture seeping in.',
    w7: 'Habit 7: kept off sun and rain, the carved piece lasts for years.'
  };
  bar.hidden = false;
  buttons.forEach(function (button, index) { button.tabIndex = index === 0 ? 0 : -1; });
  function choose(button) {
    var key = button.getAttribute('data-c');
    var on = button.getAttribute('aria-pressed') !== 'true';
    buttons.forEach(function (other) {
      other.setAttribute('aria-pressed', String(on && other === button));
      other.tabIndex = other === button ? 0 : -1;
    });
    if (on) stage.setAttribute('data-on', key); else stage.removeAttribute('data-on');
    kit.say(on ? words[key] : 'All seven habits shown.');
  }
  buttons.forEach(function (button, index) {
    button.addEventListener('click', function () { choose(button); });
    button.addEventListener('keydown', function (event) {
      var next = null;
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = buttons[(index + 1) % buttons.length];
      else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = buttons[(index + buttons.length - 1) % buttons.length];
      else if (event.key === 'Home') next = buttons[0];
      else if (event.key === 'End') next = buttons[buttons.length - 1];
      if (!next) return;
      event.preventDefault();
      buttons.forEach(function (other) { other.tabIndex = other === next ? 0 : -1; });
      next.focus();
    });
  });
});
