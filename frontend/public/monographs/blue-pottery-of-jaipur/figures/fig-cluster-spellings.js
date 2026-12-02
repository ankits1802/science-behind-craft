BP.figure('fig-cluster-spellings', function (fig, kit) {
  'use strict';
  var bar = fig.querySelector('.conc');
  var map = fig.querySelector('.fig-body svg');
  var keys = Array.prototype.slice.call(bar.querySelectorAll('button[data-place]'));

  function show(place) {
    keys.forEach(function (key) { key.setAttribute('aria-pressed', String(key.getAttribute('data-place') === place)); });
    if (place === null) {
      bar.removeAttribute('data-on');
      map.removeAttribute('data-on');
      kit.say('All ' + keys.length + ' places shown.');
      return;
    }
    bar.setAttribute('data-on', place);
    map.setAttribute('data-on', place);
    var key = keys.filter(function (each) { return each.getAttribute('data-place') === place; })[0];
    var mentions = key.parentNode.querySelectorAll('.conc-sp li').length;
    var ways = Number(key.getAttribute('data-ways'));
    kit.say(key.getAttribute('data-name') + ': ' + mentions + (mentions === 1 ? ' mention' : ' mentions') + ', spelled ' + ways + (ways === 1 ? ' way' : ' ways') + '; ' + key.getAttribute('data-where') + '.');
  }

  function focusKey(at) {
    keys.forEach(function (key, index) { key.tabIndex = index === at ? 0 : -1; });
    keys[at].focus();
  }

  keys.forEach(function (key, at) {
    key.addEventListener('click', function () {
      show(key.getAttribute('aria-pressed') === 'true' ? null : key.getAttribute('data-place'));
    });
    key.addEventListener('keydown', function (event) {
      var last = keys.length - 1;
      var next = { ArrowRight: at === last ? 0 : at + 1, ArrowDown: at === last ? 0 : at + 1, ArrowLeft: at === 0 ? last : at - 1, ArrowUp: at === 0 ? last : at - 1, Home: 0, End: last }[event.key];
      if (next === undefined) return;
      event.preventDefault();
      focusKey(next);
    });
  });
});
