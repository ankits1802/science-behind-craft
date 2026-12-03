BP.figure('fig-one-vase', function (fig, kit) {
  'use strict';
  var vase = fig.querySelector('[data-vase]');
  var keys = Array.prototype.slice.call(fig.querySelectorAll('[data-switches] button'));
  var reset = fig.querySelector('[data-reset]');
  var rows = Array.prototype.slice.call(fig.querySelectorAll('.outcomes li'));
  var EXCLUSIVE = { thin: 'thick', thick: 'thin' };
  var SAID = {
    wheel: 'Hard-pressed on the wheel: no large body rises; the vase is left a dashed outline over a lump, to be moulded instead.',
    thin: 'Glazed too thin: no shine, and the pores of the body left open.',
    thick: 'Glazed too thick: a heavy coat that dries matte.',
    touch: 'Touching another piece in the kiln: stuck, and black where they meet.',
    fast: 'Cooled fast: a crack through its wall.',
    lead: 'A lead body and glaze: water beading through the foot, and blackened glaze.',
    monsoon: 'Made in the monsoon: left an undried form, no paint, no glaze, no fire.'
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
