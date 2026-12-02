BP.figure('fig-one-vase', function (fig, kit) {
  'use strict';
  var vase = fig.querySelector('[data-vase]');
  var keys = Array.prototype.slice.call(fig.querySelectorAll('[data-switches] button'));
  var reset = fig.querySelector('[data-reset]');
  var rows = Array.prototype.slice.call(fig.querySelectorAll('.outcomes li'));
  var EXCLUSIVE = { thin: 'thick', thick: 'thin' };
  var SAID = {
    wheel: 'Hard-pressed on the wheel: the dough lacks the plasticity for a large piece.',
    thin: 'Glazed too thin: the pores are left exposed.',
    thick: 'Glazed too thick: a matte finish.',
    touch: 'Touching another piece in the kiln: it may turn black.',
    fast: 'Cooled fast: rapid changes of temperature crack the ware.',
    lead: 'A lead body and glaze: water leaks through the porous body, it is fragile, and the glaze blackens.',
    monsoon: 'The monsoon: work stops, because the pieces dry in the sun.'
  };
  var NAME = { wheel: 'Hard-pressing', thin: 'The thin glaze', thick: 'The thick glaze', touch: 'Touching in the kiln', fast: 'Fast cooling', lead: 'The lead body and glaze', monsoon: 'The monsoon' };

  function on() { return (vase.getAttribute('data-on') || '').split(' ').filter(Boolean); }

  function draw(list) {
    vase.setAttribute('data-on', list.join(' '));
    keys.forEach(function (key) { key.setAttribute('aria-pressed', String(list.indexOf(key.getAttribute('data-k')) >= 0)); });
    rows.forEach(function (row) { row.classList.toggle('on', list.indexOf(row.getAttribute('data-k')) >= 0); });
  }

  function flip(k) {
    var list = on();
    var at = list.indexOf(k);
    if (at >= 0) {
      list.splice(at, 1);
      draw(list);
      kit.say(NAME[k] + ' switched off.' + (list.length ? '' : ' The vase as made.'));
      return;
    }
    if (EXCLUSIVE[k]) list = list.filter(function (each) { return each !== EXCLUSIVE[k]; });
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
    kit.say('The vase as made.');
  });
});
