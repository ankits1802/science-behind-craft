BP.figure('fig-how-hot', function (fig, kit) {
  'use strict';
  var slider = fig.querySelector('input');
  var needle = fig.querySelector('.needle');
  var told = fig.querySelector('.told');
  var bars = Array.prototype.slice.call(fig.querySelectorAll('.br'));
  if (!slider || !needle || !told) return;
  var WORDS = ['None of the four', 'One of the four', 'Two of the four', 'Three of the four', 'All four'];
  function read() {
    var heat = Number(slider.value);
    var held = 0;
    bars.forEach(function (bar) {
      var inside = heat >= Number(bar.dataset.a) && heat <= Number(bar.dataset.b);
      held += inside ? 1 : 0;
      bar.classList.toggle('off', !inside);
    });
    needle.style.transform = 'translateX(' + ((heat - 330) * 460 / 300) + 'px)';
    told.textContent = heat + ' °C. ' + WORDS[held] + (held === 1 ? ' allows it.' : ' allow it.');
    slider.setAttribute('aria-valuetext', told.textContent);
  }
  slider.addEventListener('input', read);
  read();
});
