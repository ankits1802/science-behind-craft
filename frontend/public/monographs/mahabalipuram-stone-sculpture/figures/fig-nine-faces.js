BP.figure('fig-nine-faces', function (fig, kit) {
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
  var buttons = rove(fig.querySelector('.nf-keys'));
  var slide = fig.querySelector('.nf-slide');
  var input = slide.querySelector('input');
  var bands = fig.querySelector('.nf-bands');
  var face = fig.querySelector('.nf-face');
  var rulers = all('.nf-r');
  var places = ['the crown', 'the face', 'the shoulders', 'the chest', 'the waist', 'the hips', 'the thighs', 'the shins', 'the feet'];
  var part = 92.78;
  function carry() {
    var step = Number(input.value);
    face.setAttribute('transform', 'translate(0 ' + (part * (step - 1)).toFixed(1) + ')');
    all('.nf-b').forEach(function (band) { band.classList.toggle('on', Number(band.getAttribute('data-n')) === step); });
    input.setAttribute('aria-valuetext', 'Part ' + step + ' of 9, at ' + places[step - 1]);
  }
  function pick(key) {
    buttons.forEach(function (button) { button.setAttribute('aria-pressed', String(button.getAttribute('data-k') === key)); });
    bands.style.display = key === '9' ? 'inline' : 'none';
    face.style.display = key === '9' ? 'inline' : 'none';
    slide.hidden = key !== '9';
    rulers.forEach(function (ruler) { ruler.style.display = ruler.getAttribute('data-r') === key ? 'inline' : 'none'; });
  }
  buttons.forEach(function (button) {
    button.addEventListener('click', function () {
      var key = button.getAttribute('data-k');
      pick(key);
      kit.say(key === '9' ? 'Nine parts from crown to sole.' : 'The same height in ' + button.textContent + ', dark and light by turns, every tenth part longer.');
    });
  });
  input.addEventListener('input', function () {
    carry();
    kit.say('Part ' + input.value + ' of 9 lies at ' + places[Number(input.value) - 1] + '.');
  });
  pick('9');
  carry();
});
