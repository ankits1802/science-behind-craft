BP.figure('fig-sun-bleach', function (fig, kit) {
  'use strict';
  var sec = fig.querySelector('.sb-sec');
  var togs = Array.prototype.slice.call(fig.querySelectorAll('.sb-tog button'));
  var phs = Array.prototype.slice.call(fig.querySelectorAll('.sb-ph button'));
  var PH = {
    acid: 'below pH 5, where loose alizarin is yellow',
    mid: 'pH 5 to 10, where loose alizarin is red',
    alk: 'above pH 10, where loose alizarin is purple'
  };

  function state() {
    var wet = sec.getAttribute('data-wet') === 'on';
    var sun = sec.getAttribute('data-sun') === 'on';
    var ph = PH[sec.getAttribute('data-ph')];
    var ground;
    if (wet && sun) ground = 'The wet ground in the sun: its loose alizarin is broken to colourless fragments and the fibres are white again.';
    else if (sun) ground = 'In the sun but dry: no source here describes this, so the stain is left as it was.';
    else if (wet) ground = 'Sprinkled, out of the sun: the ground takes the water and swells, and its loose alizarin is still there.';
    else ground = 'Out of the bath, dry and in shade: loose alizarin stains the ground.';
    var print = wet ? ' The print takes the water less readily and stays red.' : ' The print stays red.';
    kit.say(ground + print + ' The water is ' + ph + '.');
  }

  function roving(keys) {
    keys.forEach(function (key, at) {
      key.tabIndex = at === 0 ? 0 : -1;
      key.addEventListener('keydown', function (event) {
        var last = keys.length - 1;
        var next = { ArrowRight: at === last ? 0 : at + 1, ArrowDown: at === last ? 0 : at + 1, ArrowLeft: at === 0 ? last : at - 1, ArrowUp: at === 0 ? last : at - 1, Home: 0, End: last }[event.key];
        if (next === undefined) return;
        event.preventDefault();
        keys.forEach(function (each, index) { each.tabIndex = index === next ? 0 : -1; });
        keys[next].focus();
      });
    });
  }

  togs.forEach(function (key) {
    key.addEventListener('click', function () {
      var on = key.getAttribute('aria-pressed') !== 'true';
      key.setAttribute('aria-pressed', String(on));
      sec.setAttribute('data-' + key.getAttribute('data-tog'), on ? 'on' : 'off');
      state();
    });
  });

  phs.forEach(function (key) {
    key.addEventListener('click', function () {
      phs.forEach(function (each) { each.setAttribute('aria-pressed', String(each === key)); });
      sec.setAttribute('data-ph', key.getAttribute('data-ph'));
      state();
    });
  });

  roving(togs);
  roving(phs);
  phs.forEach(function (key) { key.tabIndex = key.getAttribute('aria-pressed') === 'true' ? 0 : -1; });
});
