BP.figure('fig-pot-motifs', function (fig, kit) {
  'use strict';
  var keys = Array.prototype.slice.call(fig.querySelectorAll('.fig-key button[data-w]'));
  var calls = Array.prototype.slice.call(fig.querySelectorAll('.pm-calls li'));
  var NAME = { gi: 'the GI application', cm: 'Ceramics Monthly' };

  function words(item) {
    return item.querySelector('.pm-m').textContent + ', ' + item.querySelector('.pm-src').textContent;
  }

  function show(w) {
    keys.forEach(function (key) { key.setAttribute('aria-pressed', String(key.getAttribute('data-w') === w)); });
    if (!w) {
      fig.removeAttribute('data-w');
      kit.say('Every callout shown.');
      return;
    }
    fig.setAttribute('data-w', w);
    var lit = calls.filter(function (item) { return (' ' + item.getAttribute('data-w') + ' ').indexOf(' ' + w + ' ') >= 0; });
    kit.say(lit.length + ' callouts use the words of ' + NAME[w] + ': ' + lit.map(words).join('; ') + '.');
  }

  keys.forEach(function (key, at) {
    key.tabIndex = at === 0 ? 0 : -1;
    key.addEventListener('click', function () {
      show(key.getAttribute('aria-pressed') === 'true' ? null : key.getAttribute('data-w'));
    });
    key.addEventListener('keydown', function (event) {
      var last = keys.length - 1;
      var next = { ArrowRight: at === last ? 0 : at + 1, ArrowDown: at === last ? 0 : at + 1, ArrowLeft: at === 0 ? last : at - 1, ArrowUp: at === 0 ? last : at - 1, Home: 0, End: last }[event.key];
      if (next === undefined) return;
      event.preventDefault();
      keys.forEach(function (each, index) { each.tabIndex = index === next ? 0 : -1; });
      keys[next].focus();
    });
  });
});
