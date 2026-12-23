BP.figure('fig-bag', function (fig, kit) {
  'use strict';
  var button = fig.querySelector('[data-act="roll"]');
  var count = fig.querySelector('[data-count]');
  var groups = { bag: [], drum: [] };
  fig.querySelectorAll('.tum').forEach(function (group, at) {
    groups[at % 2 ? 'drum' : 'bag'].push(Array.prototype.map.call(group.children, function (bead) {
      var orbit = bead.getAttribute('data-o').split(' ').map(Number);
      return { bead: bead, a: orbit[0], b: orbit[1], t: orbit[2] };
    }));
  });
  var WHOLE = { bag: 15, drum: 7 };
  var days = { bag: 0, drum: 0 };
  var frame = 0;
  var holding = false;
  var running = false;
  var before = 0;
  function lens(name) {
    var done = Math.min(1, days[name] / WHOLE[name]);
    fig.querySelectorAll('.l-' + name).forEach(function (view) {
      view.querySelector('.scr').style.opacity = 1 - done;
      view.querySelector('.shine').style.opacity = done * (name === 'bag' ? 0.45 : 1);
    });
  }
  function tumble(name, angle) {
    groups[name].forEach(function (set) {
      set.forEach(function (one) {
        one.bead.setAttribute('cx', (one.a * Math.cos(one.t + angle)).toFixed(1));
        one.bead.setAttribute('cy', (one.b * Math.sin(one.t + angle)).toFixed(1));
      });
    });
  }
  function tell() {
    count.textContent = 'The bag: day ' + Math.min(15, Math.floor(days.bag)) + ' of 15. The drum: ' + (days.drum >= 7 ? 'finished, after a week.' : 'day ' + Math.floor(days.drum) + ' of about 7.');
  }
  function end() {
    running = false;
    holding = false;
    kit.say('Fifteen days, and only a low lustre. The drum was done in about seven, and nobody held it.');
  }
  function add(bag, drum) {
    days.bag = Math.min(15, days.bag + bag);
    days.drum = Math.min(7, days.drum + drum);
    lens('bag');
    lens('drum');
    tell();
    if (days.bag >= 15) end();
  }
  function more() {
    add(1, 1);
    if (days.bag < 15) kit.say('One more day in the bag: ' + Math.floor(days.bag) + ' of 15.');
  }
  function step(time) {
    if (!running) return;
    var gone = before ? Math.min(0.1, (time - before) / 1000) : 0;
    before = time;
    add(holding ? gone : 0, gone);
    tumble('bag', days.bag * 2.4);
    if (days.drum < 7) tumble('drum', days.drum * 4);
    if (running && (holding || days.drum < 7)) frame = requestAnimationFrame(step);
    else { running = false; before = 0; }
  }
  function start() {
    if (days.bag >= 15) { days.bag = 0; days.drum = 0; }
    if (kit.reduced()) { more(); return; }
    holding = true;
    kit.say('Rolling.');
    if (!running) { running = true; before = 0; frame = requestAnimationFrame(step); }
  }
  function stop() {
    if (!holding) return;
    holding = false;
    kit.say('The bag stops when you stop. The drum does not.');
  }
  var pressed = false;
  button.addEventListener('pointerdown', function (event) {
    if (event.button) return;
    pressed = true;
    if (button.setPointerCapture) { try { button.setPointerCapture(event.pointerId); } catch (error) { pressed = true; } }
    start();
  });
  button.addEventListener('pointerup', stop);
  button.addEventListener('pointercancel', stop);
  button.addEventListener('contextmenu', function (event) { event.preventDefault(); });
  button.addEventListener('keydown', function (event) {
    if (event.key !== ' ' && event.key !== 'Enter') return;
    event.preventDefault();
    if (!event.repeat) start();
  });
  button.addEventListener('keyup', function (event) { if (event.key === ' ' || event.key === 'Enter') { event.preventDefault(); stop(); } });
  button.addEventListener('blur', stop);
  button.addEventListener('click', function () {
    if (pressed) { pressed = false; return; }
    if (days.bag >= 15) { days.bag = 0; days.drum = 0; }
    more();
  });
});
