BP.figure('fig-125-asked', function (fig, kit) {
  'use strict';
  function pick(bar, choose) {
    var buttons = Array.prototype.slice.call(bar.querySelectorAll('button'));
    function set(index) {
      buttons.forEach(function (button, place) {
        button.setAttribute('aria-pressed', String(place === index));
        button.tabIndex = place === index ? 0 : -1;
      });
    }
    buttons.forEach(function (button, index) {
      button.addEventListener('click', function () { set(index); choose(button.dataset.v, button); });
      button.addEventListener('keydown', function (event) {
        var step = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0;
        if (!step) return;
        event.preventDefault();
        buttons[(index + step + buttons.length) % buttons.length].focus();
      });
    });
    return set;
  }
  var asked = {"ppe":[56,"used protective equipment"],"dys":[33,"were short of breath"],"cough":[25,"had a cough"],"phl":[17,"brought up phlegm"],"copd":[14,"had chronic obstructive lung disease"],"tb":[4,"had a history of lung tuberculosis"],"prim":[36,"had primary schooling"],"none":[12,"could not read or write"]};
  var sets = Array.prototype.slice.call(fig.querySelectorAll('.men'));
  pick(fig.querySelector('.kv-pick'), function (value) {
    var count = asked[value][0];
    sets.forEach(function (set) {
      Array.prototype.forEach.call(set.children, function (man, index) { man.classList.toggle('lit', index < count); });
    });
    fig.querySelector('[data-n]').textContent = String(count);
    fig.querySelector('[data-w]').textContent = asked[value][1];
    kit.say(count + ' of 125 ' + asked[value][1] + '.');
  });
});
