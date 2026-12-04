BP.figure('fig-what-if', function (fig, kit) {
  'use strict';
  var top = fig.querySelector('[data-top]');
  var keys = Array.prototype.slice.call(fig.querySelectorAll('[data-switches] button'));
  var reset = fig.querySelector('[data-reset]');
  var rows = Array.prototype.slice.call(fig.querySelectorAll('.outcomes > li[data-k]'));
  var SAID = {
    "steel": "Shaped with steel: the cornelian petal stays an uncut blank over its empty groove.",
    "gap": "A gap in the fit: a dark line shows round every piece.",
    "dry": "Not left to dry: the right petal lifts at its edge.",
    "grit": "Stopped at the coarse grit: grooves cross the whole top.",
    "rain": "Left in the rain: the marble is pitted and its polish gone.",
    "knife": "A pen-knife round the joint: the left petal comes out of its groove.",
    "sirohi": "A Sirohi bed: in time the marble loses its shine."
  };
  var NAME = {"steel":"Shape the cornelian with steel","gap":"Leave a gap in the fit","dry":"Skip the drying","grit":"Stop at the coarse grit","rain":"Leave it out in the rain","knife":"Work a pen-knife round a joint","sirohi":"Set it in Sirohi marble"};

  function on() { return (top.getAttribute('data-on') || '').split(' ').filter(Boolean); }

  function draw(list) {
    top.setAttribute('data-on', list.join(' '));
    keys.forEach(function (key) { key.setAttribute('aria-pressed', String(list.indexOf(key.getAttribute('data-k')) >= 0)); });
    rows.forEach(function (row) { row.classList.toggle('on', list.indexOf(row.getAttribute('data-k')) >= 0); });
  }

  function flip(k) {
    var list = on();
    var at = list.indexOf(k);
    if (at >= 0) {
      list.splice(at, 1);
      draw(list);
      kit.say(NAME[k] + ': switched off.' + (list.length ? '' : ' The top as made.'));
      return;
    }
    list.push(k);
    draw(list);
    kit.say(SAID[k]);
  }

  keys.forEach(function (key, at) {
    key.tabIndex = at === 0 ? 0 : -1;
    key.addEventListener('click', function () { flip(key.getAttribute('data-k')); });
    key.addEventListener('keydown', function (event) {
      var last = keys.length - 1;
      var next = { ArrowRight: at === last ? 0 : at + 1, ArrowDown: at === last ? 0 : at + 1, ArrowLeft: at === 0 ? last : at - 1, ArrowUp: at === 0 ? last : at - 1, Home: 0, End: last }[event.key];
      if (next === undefined) return;
      event.preventDefault();
      keys.forEach(function (each, index) { each.tabIndex = index === next ? 0 : -1; });
      keys[next].focus();
    });
  });

  reset.addEventListener('click', function () {
    draw([]);
    kit.say('The top as made.');
  });
});
