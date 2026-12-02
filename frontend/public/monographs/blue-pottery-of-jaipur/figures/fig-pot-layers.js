BP.figure('fig-pot-layers', function (fig, kit) {
  'use strict';
  var panels = fig.querySelector('.pl-panels');
  var shows = Array.prototype.slice.call(fig.querySelectorAll('[data-show]')).filter(function (el) { return el.tagName === 'BUTTON'; });
  var layers = Array.prototype.slice.call(fig.querySelectorAll('[data-layer]'));
  var NAMES = { glaze: 'Glaze', paint: 'Paint', coat: 'Ground coat', body: 'Body' };

  function rove(keys, onMove) {
    keys.forEach(function (key, at) {
      key.addEventListener('keydown', function (event) {
        var last = keys.length - 1;
        var next = { ArrowRight: at === last ? 0 : at + 1, ArrowDown: at === last ? 0 : at + 1, ArrowLeft: at === 0 ? last : at - 1, ArrowUp: at === 0 ? last : at - 1, Home: 0, End: last }[event.key];
        if (next === undefined) return;
        event.preventDefault();
        keys.forEach(function (each, index) { each.tabIndex = index === next ? 0 : -1; });
        keys[next].focus();
        if (onMove) onMove(keys[next]);
      });
    });
  }

  function showState(state) {
    panels.setAttribute('data-show', state);
    shows.forEach(function (button) { button.setAttribute('aria-pressed', String(button.getAttribute('data-show') === state)); });
    kit.say(state === 'before' ? 'Before firing: the paint and glaze are raw.' : 'After firing: the paint is deep blue and the glaze fused.');
  }

  function showLayer(layer) {
    layers.forEach(function (button) { button.setAttribute('aria-pressed', String(button.getAttribute('data-layer') === layer)); });
    if (layer === null) {
      panels.removeAttribute('data-on');
      kit.say('All four layers shown.');
      return;
    }
    panels.setAttribute('data-on', layer);
    kit.say(NAMES[layer] + ' shown, before and after firing.');
  }

  shows.forEach(function (button) {
    button.addEventListener('click', function () { showState(button.getAttribute('data-show')); });
  });
  layers.forEach(function (button) {
    button.addEventListener('click', function () {
      showLayer(button.getAttribute('aria-pressed') === 'true' ? null : button.getAttribute('data-layer'));
    });
  });
  rove(shows, function (button) { showState(button.getAttribute('data-show')); });
  rove(layers);
});
