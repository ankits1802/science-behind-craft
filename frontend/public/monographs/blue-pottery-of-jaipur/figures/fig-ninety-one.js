BP.figure('fig-ninety-one', function (fig, kit) {
  'use strict';
  var crowd = fig.querySelector('svg[data-crowd]');
  var people = Array.prototype.slice.call(crowd.querySelectorAll('.w'));
  var buttons = Array.prototype.slice.call(fig.querySelectorAll('[data-views] [data-view]'));
  var groups = {
    task: [[47, 18], [17, 106], [8, 150], [12, 172], [4, 194], [3, 216]],
    years: [[38, 18], [48, 106], [4, 194], [1, 216]]
  };
  var said = {
    lung: 'Lung function: 10 of the 91 normal for an adult.',
    task: 'By task: 47 every step, 17 body only, 8 designing and colouring, 12 colouring only, 4 glass, 3 preparing colours.',
    years: 'By years in the units: 38 up to 10, 48 for 10 to 30, 4 over 30; those counts come to 90, so one worker is left hatched.'
  };
  var home = people.map(function (person) {
    return [parseFloat(person.getAttribute('x')), parseFloat(person.getAttribute('y'))];
  });

  function layout(view) {
    if (view === 'lung') return home;
    var spots = [];
    groups[view].forEach(function (group) {
      for (var i = 0; i < group[0]; i += 1) spots.push([128 + (i % 12) * 16, group[1] - 4 + Math.floor(i / 12) * 22]);
    });
    return spots;
  }

  function place(view) {
    var spots = layout(view);
    people.forEach(function (person, index) {
      person.style.transform = 'translate(' + spots[index][0] + 'px, ' + spots[index][1] + 'px)';
    });
  }

  function choose(view) {
    crowd.setAttribute('data-view', view);
    fig.setAttribute('data-view', view);
    buttons.forEach(function (button) { button.setAttribute('aria-pressed', String(button.getAttribute('data-view') === view)); });
    place(view);
    kit.say(said[view]);
  }

  people.forEach(function (person) {
    person.setAttribute('x', '0');
    person.setAttribute('y', '0');
  });
  place('lung');
  fig.setAttribute('data-view', 'lung');
  window.requestAnimationFrame(function () { window.requestAnimationFrame(function () { crowd.setAttribute('data-ready', ''); }); });

  buttons.forEach(function (button, at) {
    button.tabIndex = at === 0 ? 0 : -1;
    button.addEventListener('click', function () { choose(button.getAttribute('data-view')); });
    button.addEventListener('keydown', function (event) {
      var last = buttons.length - 1;
      var next = { ArrowRight: at === last ? 0 : at + 1, ArrowDown: at === last ? 0 : at + 1, ArrowLeft: at === 0 ? last : at - 1, ArrowUp: at === 0 ? last : at - 1, Home: 0, End: last }[event.key];
      if (next === undefined) return;
      event.preventDefault();
      buttons.forEach(function (other, index) { other.tabIndex = index === next ? 0 : -1; });
      buttons[next].focus();
      choose(buttons[next].getAttribute('data-view'));
    });
  });
});
