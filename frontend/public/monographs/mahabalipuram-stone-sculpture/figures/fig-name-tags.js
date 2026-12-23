BP.figure('fig-name-tags', function (fig, kit) {
  'use strict';
  function pick(buttons, choose) {
    buttons.forEach(function (button, index) {
      button.addEventListener('click', function () { set(index); choose(button.dataset.v, true); });
      button.addEventListener('keydown', function (event) {
        var step = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0;
        if (!step) return;
        event.preventDefault();
        buttons[(index + step + buttons.length) % buttons.length].focus();
      });
    });
    function set(index) {
      buttons.forEach(function (button, place) {
        button.setAttribute('aria-pressed', String(place === index));
        button.tabIndex = place === index ? 0 : -1;
      });
    }
    return set;
  }
  var tags = fig.querySelector('.tags');
  var stones = Array.prototype.slice.call(tags.children);
  pick(Array.prototype.slice.call(fig.querySelectorAll('.kv-pick button')), function (value) {
    tags.setAttribute('data-v', value);
    var blank = stones.filter(function (stone) { return stone.querySelector('[data-who="' + value + '"]').classList.contains('none'); }).length;
    kit.say((stones.length - blank) + ' of six stones named; ' + (blank ? blank + ' left without a name.' : 'none left blank.'));
  });
});
