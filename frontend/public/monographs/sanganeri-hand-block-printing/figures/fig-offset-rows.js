BP.figure('fig-offset-rows', function (fig, kit) {
  'use strict';
  var svg = fig.querySelector('.or-svg');
  var ctl = fig.querySelector('.or-ctl');
  var layouts = Array.prototype.slice.call(ctl.querySelectorAll('[data-layout]'));
  var guides = ctl.querySelector('[data-guides]');

  function said() {
    var offset = svg.getAttribute('data-layout') === 'offset';
    var on = svg.getAttribute('data-guides') === 'on';
    if (offset) return on ? 'Offset rows: each spray’s nearest neighbours lie on two diagonals.' : 'Offset rows, without the guide lines.';
    return on ? 'Straight rows: the nearest neighbours lie in columns, and no diagonal leads the eye.' : 'Straight rows, without the guide lines.';
  }

  layouts.forEach(function (button) {
    button.addEventListener('click', function () {
      svg.setAttribute('data-layout', button.getAttribute('data-layout'));
      layouts.forEach(function (other) { other.setAttribute('aria-pressed', String(other === button)); });
      kit.say(said());
    });
  });
  guides.addEventListener('click', function () {
    var on = svg.getAttribute('data-guides') !== 'on';
    svg.setAttribute('data-guides', on ? 'on' : 'off');
    guides.setAttribute('aria-pressed', String(on));
    kit.say(said());
  });
  ctl.hidden = false;
});
