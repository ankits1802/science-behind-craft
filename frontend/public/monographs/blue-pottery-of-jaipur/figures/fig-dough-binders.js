BP.figure('fig-dough-binders', function (fig, kit) {
  'use strict';
  var wet = fig.querySelector('.wet');
  var water = fig.querySelector('[data-water]');
  var timer = 0;

  water.addEventListener('click', function () {
    window.clearTimeout(timer);
    kit.say('In water the gum swells to form a transparent mass.');
    if (kit.reduced()) return;
    wet.classList.add('is-start');
    wet.getBoundingClientRect();
    timer = window.setTimeout(function () { wet.classList.remove('is-start'); }, 60);
  });
  kit.onMotion(function () {
    if (!kit.reduced()) return;
    window.clearTimeout(timer);
    wet.classList.remove('is-start');
  });
});
