BP.figure('fig-face-and-crown', function (fig, kit) {
  'use strict';
  function all(selector) { return Array.prototype.slice.call(fig.querySelectorAll(selector)); }
  var slide = fig.querySelector('.fc-slide');
  var input = slide.querySelector('input');
  var out = slide.querySelector('output');
  var lines = all('.fc-line');
  function paint() {
    var share = Number(input.value) / 100;
    lines.forEach(function (line) {
      var y = Number(line.getAttribute('data-rim')) - share * Number(line.getAttribute('data-face'));
      Array.prototype.forEach.call(line.querySelectorAll('path'), function (path) {
        path.setAttribute('d', path.getAttribute('d').replace(/^(M[\d.]+ )[-\d.]+/, function (whole, start) { return start + Math.max(2, y).toFixed(1); }));
      });
    });
    out.textContent = share.toFixed(2) + ' faces: ' + (share > 1.5 ? 'over the ceiling. The rule stops the carver here.' : share > 1.44 ? 'touching the ceiling.' : share > 1.27 ? 'where these two carvers stopped, or close to it.' : 'room to spare.');
    input.setAttribute('aria-valuetext', out.textContent);
    lines.forEach(function (line) { line.classList.toggle('over', share > 1.5); });
  }
  slide.hidden = false;
  input.addEventListener('input', paint);
  out.textContent = 'Drag to try a taller or a lower crown on both heads.';
});
