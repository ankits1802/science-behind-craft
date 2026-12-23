BP.figure('fig-year', function (fig, kit) {
  'use strict';
  var stage = fig.querySelector('[data-stage]');
  var buttons = Array.prototype.slice.call(fig.querySelectorAll('.picks button'));
  if (!stage || !buttons.length) return;
  var SAID = {
    "all": "The whole year.",
    "jan": "January: miners at work (1821). Under 1 mm of rain round Khambhat and under 1 mm round Ratanpur; 20 and 22 °C.",
    "feb": "February: miners at work (1821). Under 1 mm of rain round Khambhat and under 1 mm round Ratanpur; 23 and 24 °C.",
    "mar": "March: miners at work (1821), stones in the sun (1880), better stones fired (published 2000). Under 1 mm of rain round Khambhat and under 1 mm round Ratanpur; 27 and 28 °C.",
    "apr": "April: miners at work (1821), stones in the sun (1880), better stones fired (published 2000). Under 1 mm of rain round Khambhat and under 1 mm round Ratanpur; 31 and 31 °C.",
    "may": "May: fire trench (1880), better stones fired (published 2000). 8 mm of rain round Khambhat and 8 mm round Ratanpur; 33 and 32 °C.",
    "jun": "June: pits shut (1880), pits shut (published 2000). 106 mm of rain round Khambhat and 125 mm round Ratanpur; 32 and 31 °C.",
    "jul": "July: pits shut (1880), pits shut (published 2000). 342 mm of rain round Khambhat and 355 mm round Ratanpur; 29 and 28 °C.",
    "aug": "August: pits shut (1880), pits shut (published 2000). 241 mm of rain round Khambhat and 282 mm round Ratanpur; 28 and 28 °C.",
    "sep": "September: miners at work (1821), pits shut (1880), pits shut (published 2000). 167 mm of rain round Khambhat and 181 mm round Ratanpur; 29 and 28 °C.",
    "oct": "October: miners at work (1821), pits shut (1880). 31 mm of rain round Khambhat and 42 mm round Ratanpur; 28 and 29 °C.",
    "nov": "November: miners at work (1821). 10 mm of rain round Khambhat and 11 mm round Ratanpur; 25 and 26 °C.",
    "dec": "December: miners at work (1821). Under 1 mm of rain round Khambhat and 1 mm round Ratanpur; 21 and 23 °C."
  };
  function hold(index) {
    buttons.forEach(function (button, place) {
      button.setAttribute('aria-pressed', String(place === index));
      button.tabIndex = place === index ? 0 : -1;
    });
  }
  buttons.forEach(function (button, index) {
    button.addEventListener('click', function () {
      hold(index);
      stage.setAttribute('data-v', button.dataset.v);
      kit.say(SAID[button.dataset.v]);
    });
    button.addEventListener('keydown', function (event) {
      var step = event.key === 'ArrowRight' || event.key === 'ArrowDown' ? 1 : event.key === 'ArrowLeft' || event.key === 'ArrowUp' ? -1 : 0;
      if (!step) return;
      event.preventDefault();
      buttons[(index + step + buttons.length) % buttons.length].focus();
    });
  });
});
