BP.figure('fig-draw-again', function (fig, kit) {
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
  var buttons = rove(fig.querySelector('.da-keys'));
  var strata = all('.da-l');
  var lines = all('.da-r');
  var film = all('.da-film li[data-f]');
  var depth = 0;
  var drawn = false;
  var begun = false;
  function paint() {
    strata.forEach(function (layer, at) { layer.classList.toggle('gone', at < depth); });
    lines.forEach(function (line, at) { line.classList.toggle('gone', at !== depth || !drawn); });
    var still = !begun ? 0 : drawn ? (depth ? 5 : 1) : (depth < 2 ? 2 : 4);
    film.forEach(function (item) { item.classList.toggle('on', Number(item.getAttribute('data-f')) === still); });
  }
  function begin() { if (!begun) { begun = true; depth = 0; drawn = false; } }
  buttons[0].addEventListener('click', function () {
    begin();
    if (depth >= strata.length - 1 && drawn) { depth = 0; }
    drawn = true;
    paint();
    kit.say('Drawing ' + (depth + 1) + (depth >= 9 ? ': within the 10 to 15 the carvers give.' : ': now strike.'));
  });
  buttons[1].addEventListener('click', function () {
    begin();
    if (!drawn) { paint(); kit.say('There is no line to follow. Draw before you strike.'); return; }
    if (depth === strata.length - 1) { kit.say('Fifteen drawings. This one is the figure: put the chisel down.'); return; }
    depth += 1;
    drawn = false;
    paint();
    kit.say('The blow took the line with the stone. Draw it again, one layer down.');
  });
});
