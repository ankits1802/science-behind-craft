BP.figure('fig-wet-cut', function (fig, kit) {
  'use strict';
  function all(selector) { return Array.prototype.slice.call(fig.querySelectorAll(selector)); }
  var slide = fig.querySelector('.wc-slide');
  var input = slide.querySelector('input');
  var parts = all('.wc-move');
  var heat = fig.querySelector('.wc-heat');
  function paint() {
    var push = Number(input.value);
    var depth = push < 40 ? push * 1.1 : 44 + (push - 40) * 0.3;
    parts.forEach(function (part) { part.setAttribute('transform', 'translate(0 ' + depth.toFixed(1) + ')'); });
    heat.style.strokeWidth = (2 + push / 28).toFixed(1);
    input.setAttribute('aria-valuetext', push < 40 ? 'in the weaker stone' : 'in the heavy patch');
    return push;
  }
  slide.hidden = false;
  input.addEventListener('input', function () {
    kit.say(paint() < 40 ? 'Weaker stone: the blade sinks as you push.' : 'The heavy patch: the same push now moves the blade far less.');
  });
  paint();
});
