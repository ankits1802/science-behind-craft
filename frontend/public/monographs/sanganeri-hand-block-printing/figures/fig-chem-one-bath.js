BP.figure('fig-chem-one-bath', function (fig, kit) {
  'use strict';
  var art = fig.querySelector('.ob-main');
  var ghost = art.querySelector('.ob-ghost');
  var keys = Array.prototype.slice.call(fig.querySelectorAll('.ob-steps button'));
  var reg = fig.querySelector('[data-reg]');
  var timer = 0;
  var SAY = {
    rekh: 'Step 1 of 5, the rekh struck: its syahi shows black at once on the harda-cream cloth, stem, arms and leaves.',
    datai: 'Step 2 of 5, the datai struck: the flower cups show only as clear alum paste speckled with geru.',
    wash: 'Step 3 of 5, aged and washed: the pastes have gone into the fibre and the excess is washed off. Nothing new shows.',
    dye: 'Step 4 of 5, out of the tonbri: black where the syahi went, red where the begar went, and a tinge over the ground.',
    sun: 'Step 5 of 5, after the sun: the ground white again, the red and the black unchanged.'
  };

  function strike() {
    if (kit.reduced()) return;
    ghost.classList.remove('on');
    void ghost.getBoundingClientRect();
    ghost.classList.add('on');
    window.clearTimeout(timer);
    timer = window.setTimeout(function () { ghost.classList.remove('on'); }, 800);
  }

  function choose(key) {
    var step = key.getAttribute('data-step');
    art.setAttribute('data-step', step);
    keys.forEach(function (each) { each.setAttribute('aria-pressed', String(each === key)); });
    if (step === 'rekh' || step === 'datai') strike();
    kit.say(SAY[step] + (reg.getAttribute('aria-pressed') === 'true' && step !== 'rekh' ? ' The datai was struck off its mark.' : ''));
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
    var step = art.getAttribute('data-step');
    if (off && step === 'rekh') kit.say('The datai will be struck off its mark. Strike it to see where its paste falls.');
    else if (off && (step === 'dye' || step === 'sun')) kit.say('The datai was struck off its mark: the red falls where the alum went, partly outside the black.');
    else if (off) kit.say('The datai was struck off its mark: its paste lies partly outside the black.');
    else kit.say('The datai is struck in register, its cups inside the black.');
  });
});
