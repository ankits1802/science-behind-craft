BP.figure('fig-meet', function (fig, kit) {
  'use strict';
  var profile = function (t) { return 0.46 + 0.54 * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(t), 2.2)), 0.7); };
  var LONG = 120, WIDE = 46, BORE = 6;
  function hull(points) {
    points.sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; });
    function half(list) {
      var out = [];
      list.forEach(function (p) {
        while (out.length > 1) {
          var a = out[out.length - 2], b = out[out.length - 1];
          if ((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]) > 0) break;
          out.pop();
        }
        out.push(p);
      });
      out.pop();
      return out;
    }
    return 'M' + half(points).concat(half(points.slice().reverse())).map(function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join('L') + 'Z';
  }
  function ring(along, off, size, angle) {
    var out = [];
    for (var i = 0; i < 36; i += 1) out.push([along * Math.sin(angle) + size * Math.cos(angle) * Math.cos(i * Math.PI / 18), off + size * Math.sin(i * Math.PI / 18)]);
    return out;
  }
  function solid(angle) {
    var all = [];
    for (var i = 0; i <= 24; i += 1) { var t = i / 12 - 1; all = all.concat(ring(t * LONG / 2, 0, WIDE / 2 * profile(t), angle)); }
    return hull(all);
  }
  function tube(from, to, offFrom, offTo, angle) { return hull(ring(from, offFrom, BORE / 2, angle).concat(ring(to, offTo, BORE / 2, angle))); }
  function bands(angle) {
    return [-0.82, -0.6, -0.52, -0.2, 0.04, 0.12, 0.42, 0.66, 0.74].map(function (t) { return 'M' + ring(t * LONG / 2, 0, WIDE / 2 * profile(t), angle).map(function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join('L') + 'Z'; }).join('');
  }
  var KINDS = [[0, 0, 0], [4.6, 0, 0], [0, 9, 0]];
  function drawn(kind, angle) {
    var k = KINDS[kind], half = LONG / 2;
    return { body: solid(angle), bands: bands(angle), left: tube(-half, 0, k[0], k[0], angle), right: tube(half, kind === 2 ? -14 : 0, k[2], k[1], angle), mouth: hull(ring(half, k[2], BORE / 2, angle)), face: hull(ring(half, 0, WIDE / 2 * profile(1), angle)) };
  }

  var slider = fig.querySelector('input');
  var beads = Array.prototype.slice.call(fig.querySelectorAll('.turns'));
  function turn() {
    var angle = Math.max(0.0001, slider.value * Math.PI / 180);
    beads.forEach(function (bead) {
      var now = drawn(Number(bead.getAttribute('data-kind')), angle);
      bead.querySelector('.gl-body').setAttribute('d', now.body);
      bead.querySelector('.gl-bands').setAttribute('d', now.bands);
      bead.querySelector('.gl-face').setAttribute('d', now.face);
      bead.querySelector('.gl-mouth').setAttribute('d', now.mouth);
      var bores = bead.querySelectorAll('.gl-bore');
      bores[0].setAttribute('d', now.left);
      bores[1].setAttribute('d', now.right);
      bead.querySelector('.gl-in').style.opacity = Math.max(0, Math.min(1, (Math.sin(angle) - 0.15) / 0.5));
    });
  }
  slider.addEventListener('input', turn);
  slider.addEventListener('change', function () {
    var at = Number(slider.value);
    kit.say(at < 12 ? 'End on: three round holes, and nothing to choose between them.' : at > 70 ? 'Side on: only A runs straight through.' : 'Part way round: the faults begin to show.');
  });
});
