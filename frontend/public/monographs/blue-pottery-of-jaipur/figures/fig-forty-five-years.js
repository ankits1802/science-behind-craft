BP.figure('fig-forty-five-years', function (fig, kit) {
  'use strict';
  var box = fig.querySelector('.yr');
  var input = box.querySelector('input[type="range"]');
  var cursor = fig.querySelector('.cursor');
  var x0 = Number(box.getAttribute('data-x0'));
  var step = Number(box.getAttribute('data-w'));
  var years = {};
  var first = null;
  box.getAttribute('data-years').split(' ').forEach(function (entry) {
    var parts = entry.split(':');
    if (first === null) first = Number(parts[0]);
    years[parts[0]] = { rain: parts[1], temp: parts[2] };
  });
  var events = {};
  box.getAttribute('data-events').split(' ').forEach(function (entry) {
    var parts = entry.split(':');
    events[parts[0]] = parts[1];
  });

  function show() {
    var year = input.value;
    var row = years[year];
    if (!row) return;
    cursor.setAttribute('x', String(x0 + (Number(year) - first) * step));
    cursor.setAttribute('visibility', 'visible');
    kit.say(year + ': ' + row.rain + ' mm of rain, ' + row.temp + ' °C' + (events[year] ? '; event ' + events[year] : '') + '.');
  }

  input.addEventListener('input', show);
  input.addEventListener('change', show);
});
