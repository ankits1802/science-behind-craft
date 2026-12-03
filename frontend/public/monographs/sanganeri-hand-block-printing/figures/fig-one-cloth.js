BP.figure('fig-one-cloth', function (fig, kit) {
  'use strict';
  var cloth = fig.querySelector('[data-cloth]');
  var keys = Array.prototype.slice.call(fig.querySelectorAll('[data-switches] button'));
  var reset = fig.querySelector('[data-reset]');
  var rows = Array.prototype.slice.call(fig.querySelectorAll('.outcomes li'));
  var SAID = {
    "harda": "Harda skipped: a lens on one flower shows the bare cotton holding fewer of the mordant’s ions.",
    "thin": "Paste too thin: the outlines spread and the red flushes past them.",
    "dhawai": "No dhawai in the red bath: patches and stains on the ground.",
    "tapai": "Tapai skipped: the ground stays off-white to yellow, and the print looks dull.",
    "pleats": "Pleats left closed: the border is patchy where the folds held air.",
    "dip": "One dip only: the blue stripe is a pale sky blue.",
    "alum": "Too long in the alum: the dabu over the blue stripe breaks and comes away."
  };
  var NAME = {"harda":"Skipping the harda","thin":"The thin paste","dhawai":"Leaving out the dhawai","tapai":"Skipping the tapai","pleats":"The closed pleats","dip":"The single dip","alum":"The long alum dip"};

  function on() { return (cloth.getAttribute('data-on') || '').split(' ').filter(Boolean); }

  function draw(list) {
    cloth.setAttribute('data-on', list.join(' '));
    keys.forEach(function (key) { key.setAttribute('aria-pressed', String(list.indexOf(key.getAttribute('data-k')) >= 0)); });
    rows.forEach(function (row) { row.classList.toggle('on', list.indexOf(row.getAttribute('data-k')) >= 0); });
  }

  function flip(k) {
    var list = on();
    var at = list.indexOf(k);
    if (at >= 0) {
      list.splice(at, 1);
      draw(list);
      kit.say(NAME[k] + ' switched off.' + (list.length ? '' : ' The cloth as made.'));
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
    kit.say('The cloth as made.');
  });
});
