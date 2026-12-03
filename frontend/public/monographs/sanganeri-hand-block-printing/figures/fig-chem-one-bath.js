BP.figure('fig-chem-one-bath', function (fig, kit) {
  'use strict';
  var art = fig.querySelector('.ob-main');
  var keys = Array.prototype.slice.call(fig.querySelectorAll('.ob-steps button'));
  var reg = fig.querySelector('[data-reg]');
  var SAY = {
    print: 'Step 1 of 4, printed: the syahi outline black at once, the begar petals clear with a speckle of geru, the ground harda’s creamish yellow.',
    wash: 'Step 2 of 4, aged and washed: the pastes have gone into the fibre and the excess is washed away. Nothing new shows yet.',
    dye: 'Step 3 of 4, out of the red bath: black on the iron, red on the alum, and a tinge over the ground.',
    sun: 'Step 4 of 4, after the sun: the ground white again, the red and the black unchanged.'
  };

  function choose(key) {
    var step = key.getAttribute('data-step');
    art.setAttribute('data-step', step);
    keys.forEach(function (each) { each.setAttribute('aria-pressed', String(each === key)); });
    kit.say(SAY[step]);
  }

  keys.forEach(function (key, at) {
    key.tabIndex = key.getAttribute('aria-pressed') === 'true' ? 0 : -1;
    key.addEventListener('click', function () { choose(key); });
    key.addEventListener('keydown', function (event) {
      var last = keys.length - 1;
      var next = { ArrowRight: at === last ? 0 : at + 1, ArrowDown: at === last ? 0 : at + 1, ArrowLeft: at === 0 ? last : at - 1, ArrowUp: at === 0 ? last : at - 1, Home: 0, End: last }[event.key];
      if (next === undefined) return;
      event.preventDefault();
      keys.forEach(function (each, index) { each.tabIndex = index === next ? 0 : -1; });
      keys[next].focus();
    });
  });

  reg.addEventListener('click', function () {
    var off = reg.getAttribute('aria-pressed') !== 'true';
    reg.setAttribute('aria-pressed', String(off));
    art.setAttribute('data-reg', off ? 'off' : 'on');
    kit.say(off ? 'The filler is printed off the outline: the red follows the alum, outside the black line.' : 'The filler is printed in register, inside the black outline.');
  });
});
