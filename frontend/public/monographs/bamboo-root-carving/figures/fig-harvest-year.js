BP.figure('fig-harvest-year', function (fig, kit) {
  'use strict';
  var bar = fig.querySelector('.fig-key[role="toolbar"]');
  if (!bar) return;
  var buttons = Array.prototype.slice.call(bar.querySelectorAll('button'));
  var words = ["January: 12 mm of rain and 17.9 °C on average in West Tripura. In the Jorhat culms: the study’s harvest ends.","February: 29 mm of rain and 21.0 °C on average in West Tripura. The manual’s time to clean the clumps.","March: 72 mm of rain and 25.1 °C on average in West Tripura. The manual’s time to clean the clumps.","April: 183 mm of rain and 27.1 °C on average in West Tripura. Under the arc of the carvers’ Boishakh and Joistho. Shoots are in the Chittagong Hill Tracts’ markets.","May: 414 mm of rain and 27.7 °C on average in West Tripura. Under the arc of the carvers’ Boishakh and Joistho. Shoots are in the Chittagong Hill Tracts’ markets. In the Jorhat culms: starch and soluble sugars second highest.","June: 434 mm of rain and 27.9 °C on average in West Tripura. Under the arc of the carvers’ Boishakh and Joistho. Shoots are in the Chittagong Hill Tracts’ markets. In the Jorhat culms: starch and soluble sugars highest.","July: 380 mm of rain and 27.8 °C on average in West Tripura. Shoots are in the Chittagong Hill Tracts’ markets. In the Jorhat culms: moisture highest.","August: 333 mm of rain and 28.0 °C on average in West Tripura. Shoots are in the Chittagong Hill Tracts’ markets.","September: 255 mm of rain and 27.6 °C on average in West Tripura. Shoots are in the Chittagong Hill Tracts’ markets.","October: 174 mm of rain and 26.5 °C on average in West Tripura. The sixth month of shoots in those markets, by the longer count. In the Jorhat culms: starch and soluble sugars lowest; the study’s harvest begins.","November: 49 mm of rain and 23.0 °C on average in West Tripura. In the Jorhat culms: moisture lowest; within the study’s harvest.","December: 8 mm of rain and 19.0 °C on average in West Tripura. In the Jorhat culms: within the study’s harvest."];
  bar.hidden = false;
  buttons.forEach(function (button, index) { button.tabIndex = index === 0 ? 0 : -1; });
  function choose(button) {
    var month = button.getAttribute('data-c');
    var on = button.getAttribute('aria-pressed') !== 'true';
    buttons.forEach(function (other) {
      other.setAttribute('aria-pressed', String(on && other === button));
      other.tabIndex = other === button ? 0 : -1;
    });
    if (on) fig.setAttribute('data-m', month); else fig.removeAttribute('data-m');
    kit.say(on ? words[Number(month) - 1] : 'The whole year shown.');
  }
  buttons.forEach(function (button, index) {
    button.addEventListener('click', function () { choose(button); });
    button.addEventListener('keydown', function (event) {
      var next = null;
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = buttons[(index + 1) % buttons.length];
      else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = buttons[(index + buttons.length - 1) % buttons.length];
      else if (event.key === 'Home') next = buttons[0];
      else if (event.key === 'End') next = buttons[buttons.length - 1];
      if (!next) return;
      event.preventDefault();
      buttons.forEach(function (other) { other.tabIndex = other === next ? 0 : -1; });
      next.focus();
    });
  });
});
