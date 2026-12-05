BP.figure('fig-what-if', function (fig, kit) {
  'use strict';
  var top = fig.querySelector('[data-top]');
  var groups = Array.prototype.slice.call(fig.querySelectorAll('.wi-g[data-g]'));
  var reset = fig.querySelector('[data-reset]');
  if (!top || !groups.length) return;
  var SAID = {
    "mature": "A barak root of three years or more, as made.",
    "young": "A root of one year: it may crack, decay or be eaten.",
    "culm": "A culm, not a root: no roots left for hair.",
    "flawed": "A crack hidden inside: found late, and the piece thrown away.",
    "leafed": "Dug after the new shoots have leafed, as made.",
    "joistho": "Cut in Boishakh or Joistho: full of rainwater, soft and prone to fungus.",
    "torn": "Dug carelessly: the root is ruined.",
    "sun": "Washed, and worked raw in the sun, as made.",
    "shade": "Kept wet in the shade: fungus grows.",
    "raw": "Carved raw, then dried: it shrinks and is ruined.",
    "kit": "Hammer and chisels, as made.",
    "gap": "A chisel forced into a narrow gap: the root splits, or the chisel breaks.",
    "eyes": "The eyes cut in haste: crooked eyes spoil the whole piece.",
    "small": "Six inches tall: dearer, hard on the eyes and tools, and fine carving breaks off.",
    "mallet": "A bamboo mallet in place of the hammer: it does the work, and nothing changes.",
    "full": "Sanded at 150, sealed, sunned and sanded at 320, as made.",
    "nocoat": "No Fevicol coat: the pores stay open.",
    "coarse": "Sanded at 150 only: the 320 grit’s smoothness is lost.",
    "varnish": "Varnished: shine and gloss, and it can be washed.",
    "indoor": "Kept indoors, from sun and rain, as made.",
    "weather": "Out in sun and rain: cracks widen and the surface weathers.",
    "soil": "On bare soil: fungus and termites.",
    "borer": "A borer gets in: holes, powder, and a bite to mend."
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
    var drawn = on.filter(function (key) { return key !== 'mallet'; });
    if (!drawn.length) return ' The head as made.';
    return drawn.length === 1 ? ' One change drawn.' : ' ' + drawn.length + ' changes drawn.';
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
        kit.say((SAID[button.getAttribute('data-k')] || '') + count(on));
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

  if (reset) reset.addEventListener('click', function () {
    groups.forEach(function (group) {
      var made = group.querySelector('button[data-k="' + group.getAttribute('data-made') + '"]');
      if (made) choose(group, made);
    });
    draw();
    kit.say('The head as made: a barak root of three years or more, dug after the shoots leafed, worked in the sun, carved with hammer and chisels, sanded, sealed and kept indoors.');
  });
});
