BP.figure('fig-lead-path', function (fig, kit) {
  'use strict';
  var route = fig.querySelector('svg[data-route]');
  var buttons = Array.prototype.slice.call(fig.querySelectorAll('[data-states] [data-state]'));
  var said = {
    lead: 'With lead: in the glaze, bound by a proper firing, and able to reach food after a poor one.',
    free: 'Lead-free: lead taken out of the glaze, though an old kiln once used for lead glazes can leave residues on the ware.'
  };

  function choose(state) {
    route.setAttribute('data-state', state);
    fig.setAttribute('data-state', state);
    buttons.forEach(function (button) { button.setAttribute('aria-pressed', String(button.getAttribute('data-state') === state)); });
    kit.say(said[state]);
  }

  buttons.forEach(function (button, at) {
    button.tabIndex = at === 0 ? 0 : -1;
    button.addEventListener('click', function () { choose(button.getAttribute('data-state')); });
    button.addEventListener('keydown', function (event) {
      var last = buttons.length - 1;
      var next = { ArrowRight: at === last ? 0 : at + 1, ArrowDown: at === last ? 0 : at + 1, ArrowLeft: at === 0 ? last : at - 1, ArrowUp: at === 0 ? last : at - 1, Home: 0, End: last }[event.key];
      if (next === undefined) return;
      event.preventDefault();
      buttons.forEach(function (other, index) { other.tabIndex = index === next ? 0 : -1; });
      buttons[next].focus();
      choose(buttons[next].getAttribute('data-state'));
    });
  });
  fig.setAttribute('data-state', route.getAttribute('data-state'));
});
