BP.figure('fig-oxide-lab', function (fig, kit) {
  'use strict';
  var tile = fig.querySelector('[data-tile]');
  var picks = Array.prototype.slice.call(fig.querySelectorAll('[data-pick]'));
  var paints = Array.prototype.slice.call(fig.querySelectorAll('[data-paint]'));
  var fire = fig.querySelector('[data-fire]');
  var NAME = { cobalt: 'cobalt oxide', copper: 'copper oxide', chromium: 'chrome oxide', manganese: 'manganese', iron: 'iron oxide', cadmium: 'cadmium', none: 'no oxide' };
  var SHORT = { cobalt: 'cobalt', copper: 'copper', chromium: 'chrome', manganese: 'manganese', iron: 'iron', cadmium: 'cadmium', none: 'no oxide' };
  var RAW = { cobalt: 'black', copper: 'black to brownish-black', chromium: 'green', manganese: 'black', iron: 'reddish brown', cadmium: 'light yellow', none: 'white, the bare body' };
  var FIRED = { cobalt: 'deep blue', copper: 'turquoise', chromium: 'green', manganese: 'purple or dark brown, as the sources differ', iron: 'red-brown', cadmium: 'bright yellow', none: 'white' };
  var PART = { ground: 'Ground', border: 'Border', leaves: 'Leaves and stem', petals: 'Petals', rings: 'Rings', buds: 'Buds and centres' };
  var brush = 'cobalt';
  var timer = 0;

  function roving(keys, act) {
    keys.forEach(function (key, at) {
      key.tabIndex = at === 0 ? 0 : -1;
      key.addEventListener('click', function () { act(key); });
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

  function oxideOf(part) { return tile.querySelector('[data-part="' + part + '"]').getAttribute('data-ox'); }

  function firedText() {
    return Object.keys(PART).map(function (part) {
      var ox = oxideOf(part);
      return PART[part] + ': ' + FIRED[ox] + (ox === 'none' ? '' : ', from ' + NAME[ox]);
    }).join('. ') + '.';
  }

  roving(picks, function (key) {
    brush = key.getAttribute('data-pick');
    picks.forEach(function (each) { each.setAttribute('aria-pressed', String(each === key)); });
    kit.say('Brush: ' + NAME[brush] + ', ' + RAW[brush] + ' as painted. Now paint a part of the tile.');
  });

  roving(paints, function (key) {
    var part = key.getAttribute('data-paint');
    window.clearTimeout(timer);
    Array.prototype.slice.call(tile.querySelectorAll('[data-part="' + part + '"]')).forEach(function (shape) { shape.setAttribute('data-ox', brush); });
    key.querySelector('b').textContent = SHORT[brush];
    tile.setAttribute('data-phase', 'painted');
    kit.say(PART[part] + ' painted with ' + NAME[brush] + ', ' + RAW[brush] + ' before the fire. Fire the tile to see its colour.');
  });

  fire.addEventListener('click', function () {
    window.clearTimeout(timer);
    if (kit.reduced()) {
      tile.setAttribute('data-phase', 'fired');
      kit.say('Fired. ' + firedText());
      return;
    }
    tile.setAttribute('data-phase', 'painted');
    kit.say('In the kiln.');
    tile.getBoundingClientRect();
    window.requestAnimationFrame(function () {
      tile.setAttribute('data-phase', 'fired');
      timer = window.setTimeout(function () { kit.say('Fired. ' + firedText()); }, 1500);
    });
  });

  kit.onMotion(function () {
    if (kit.reduced()) window.clearTimeout(timer);
  });
});
