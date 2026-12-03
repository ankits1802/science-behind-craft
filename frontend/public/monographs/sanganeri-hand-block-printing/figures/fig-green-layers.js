BP.figure('fig-green-layers', function (fig, kit) {
  'use strict';
  var art = fig.querySelector('.gl-art');
  var keys = Array.prototype.slice.call(fig.querySelectorAll('button[data-layer]'));

  function describe() {
    var ind = art.getAttribute('data-ind') === 'on';
    var dabu = art.getAttribute('data-dabu') === 'on';
    var yel = art.getAttribute('data-yel') === 'on';
    var bands = ind && yel ? 'green' : ind ? 'blue' : yel ? 'yellow' : 'undyed';
    var stripe = !yel && dabu ? 'under the clay crust' : dabu ? (ind ? 'blue' : 'undyed') : bands;
    return 'Outer bands ' + bands + ', middle stripe ' + stripe + '.';
  }

  keys.forEach(function (key, at) {
    key.tabIndex = at === 0 ? 0 : -1;
    key.addEventListener('click', function () {
      var on = key.getAttribute('aria-pressed') !== 'true';
      key.setAttribute('aria-pressed', String(on));
      art.setAttribute('data-' + key.getAttribute('data-layer'), on ? 'on' : 'off');
      kit.say(describe());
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
