BP.figure('fig-barak-wall', function (fig, kit) {
  'use strict';
  var tools = fig.querySelector('.br-tools');
  var button = fig.querySelector('[data-true-size]');
  var sizer = fig.querySelector('.br-sizer');
  if (!tools || !button || !sizer) return;
  tools.hidden = false;
  button.addEventListener('click', function () {
    var on = button.getAttribute('aria-pressed') !== 'true';
    button.setAttribute('aria-pressed', String(on));
    if (on) {
      sizer.setAttribute('data-true', '');
      sizer.setAttribute('tabindex', '0');
      sizer.setAttribute('role', 'region');
      sizer.setAttribute('aria-label', 'The rings at true size; scroll sideways to see them all');
    } else {
      sizer.removeAttribute('data-true');
      sizer.removeAttribute('tabindex');
      sizer.removeAttribute('role');
      sizer.removeAttribute('aria-label');
    }
    var svg = sizer.querySelector('svg');
    if (svg && BP.fit) BP.fit(svg);
    kit.say(on ? 'Shown at true size: the ruler measures 15 cm on a standard screen. Scroll sideways on a small screen.' : 'Fitted to the page again.');
  });
});
