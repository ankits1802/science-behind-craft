BP.figure('fig-what-if', function (fig, kit) {
  'use strict';
  var top = fig.querySelector('[data-top]');
  var groups = Array.prototype.slice.call(fig.querySelectorAll('[data-g]'));
  var reset = fig.querySelector('[data-reset]');
  var SAID = {
    "nardi": "Nardi, as made.",
    "neem": "Neem: the design breaks or comes out rough.",
    "other": "A wood they refuse: it cracks, stays fibrous and insects eat it.",
    "along": "Grain along the length, as made.",
    "across": "Grain across: the neck and three bridges crack along the grain.",
    "knot": "Through a knot: a hole where it is cut, and cross grain round it.",
    "shade": "Rested eight to ten days, as made.",
    "raw": "Carved raw: fungus grows on it.",
    "summer": "Brought in April to June: it dries completely in the sun’s heat and cracks.",
    "soak4": "Soaked four days in water changed each morning, as made.",
    "nosoak": "Not soaked: it cracks.",
    "smell": "Water not changed: it smells.",
    "paper": "Paper only, as made.",
    "coconut": "Coconut oil: a shine, and no crack in summer.",
    "linseed": "Linseed oil: a barrier to water, after weeks of curing.",
    "varnish": "Varnish: a film that in time cracks, chips and peels.",
    "files": "Files and 120-grit paper, as made.",
    "coarse": "A coarser paper: deeper grooves, a rougher surface.",
    "machine": "The paper machine: dust in the eyes, nose and mouth.",
    "haste": "The gouge in haste: the soft wood breaks."
  };

  function buttonsOf(group) {
    return Array.prototype.slice.call(group.querySelectorAll('button[data-k]'));
  }

  function changed() {
    var on = [];
    groups.forEach(function (group) {
      var pressed = group.querySelector('button[aria-pressed="true"]');
      var key = pressed ? pressed.getAttribute('data-k') : group.getAttribute('data-made');
      if (key !== group.getAttribute('data-made')) on.push(key);
    });
    return on;
  }

  function count(on) {
    if (!on.length) return ' The spoon as made.';
    return on.length === 1 ? ' One change drawn.' : ' ' + on.length + ' changes drawn.';
  }

  function choose(group, button) {
    buttonsOf(group).forEach(function (other) {
      other.setAttribute('aria-pressed', String(other === button));
      other.tabIndex = other === button ? 0 : -1;
    });
  }

  function draw() {
    var on = changed();
    top.setAttribute('data-on', on.join(' '));
    return on;
  }

  groups.forEach(function (group) {
    var buttons = buttonsOf(group);
    buttons.forEach(function (button) {
      button.tabIndex = button.getAttribute('aria-pressed') === 'true' ? 0 : -1;
      button.addEventListener('click', function () {
        choose(group, button);
        var on = draw();
        kit.say(SAID[button.getAttribute('data-k')] + count(on));
      });
      button.addEventListener('keydown', function (event) {
        var at = buttons.indexOf(button);
        var last = buttons.length - 1;
        var next = { ArrowRight: at === last ? 0 : at + 1, ArrowDown: at === last ? 0 : at + 1, ArrowLeft: at === 0 ? last : at - 1, ArrowUp: at === 0 ? last : at - 1, Home: 0, End: last }[event.key];
        if (next === undefined) return;
        event.preventDefault();
        buttons.forEach(function (each, index) { each.tabIndex = index === next ? 0 : -1; });
        buttons[next].focus();
      });
    });
  });

  reset.addEventListener('click', function () {
    groups.forEach(function (group) {
      var made = group.querySelector('button[data-k="' + group.getAttribute('data-made') + '"]');
      if (made) choose(group, made);
    });
    draw();
    kit.say('The spoon as made: nardi, grain along, rested, soaked four days, finished with paper and files.');
  });
});
