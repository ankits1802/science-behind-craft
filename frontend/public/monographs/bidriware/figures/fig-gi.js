BP.figure('fig-gi', function (fig, kit) {
  'use strict';
  var mark = fig.querySelector('.gi-now');
  if (!mark) return;
  var start = Date.UTC(2004, 0, 1);
  var span = Date.UTC(2036, 0, 1) - start;
  var end = Date.UTC(2035, 0, 23);
  var now = Date.now();
  var place = (now - start) / span;
  if (place < 0 || place > 1) return;
  mark.style.setProperty('--a', (place * 100).toFixed(2) + '%');
  mark.hidden = false;
  var days = Math.round((end - now) / 86400000);
  kit.say(days > 0 ? 'The upright line is today. The name has ' + days.toLocaleString('en-IN') + ' days left to run.' : 'The date on the certificate has passed.');
});
