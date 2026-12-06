BP.figure('fig-harvest-year', function (fig, kit) {
  'use strict';
  var bar = fig.querySelector('.fig-key[role="toolbar"]');
  if (!bar) return;
  var buttons = Array.prototype.slice.call(bar.querySelectorAll('button'));
  var words = ["Boishakh, across April and May: 183 mm of rain in April and 414 mm in May, at 27.1 °C and 27.7 °C on average in West Tripura. The carvers do not cut.","Joistho, across May and June: 414 mm of rain in May and 434 mm in June, at 27.7 °C and 27.9 °C on average in West Tripura. The carvers do not cut.","Asharh, across June and July: 434 mm of rain in June and 380 mm in July, at 27.9 °C and 27.8 °C on average in West Tripura. After Joistho the carvers wait until the new shoots have grown and leafed.","Srabon, across July and August: 380 mm of rain in July and 333 mm in August, at 27.8 °C and 28.0 °C on average in West Tripura.","Bhadro, across August and September: 333 mm of rain in August and 255 mm in September, at 28.0 °C and 27.6 °C on average in West Tripura.","Ashshin, across September and October: 255 mm of rain in September and 174 mm in October, at 27.6 °C and 26.5 °C on average in West Tripura.","Kartik, across October and November: 174 mm of rain in October and 49 mm in November, at 26.5 °C and 23.0 °C on average in West Tripura. Barak’s leaf fall begins in November.","Ogrohayon, across November and December: 49 mm of rain in November and 8 mm in December, at 23.0 °C and 19.0 °C on average in West Tripura. Barak sheds its leaves, with a smaller peak in December.","Poush, across December and January: 8 mm of rain in December and 12 mm in January, at 19.0 °C and 17.9 °C on average in West Tripura. Barak sheds its leaves; from January its propagules emerge best in Assam.","Magh, across January and February: 12 mm of rain in January and 29 mm in February, at 17.9 °C and 21.0 °C on average in West Tripura. Barak’s leaf fall peaks in February; its propagules emerge best.","Falgun, across February and March: 29 mm of rain in February and 72 mm in March, at 21.0 °C and 25.1 °C on average in West Tripura. Barak’s leaf fall peaks in February; its propagules emerge best until March.","Choitro, across March and April: 72 mm of rain in March and 183 mm in April, at 25.1 °C and 27.1 °C on average in West Tripura. Barak’s leaf fall and the best months for its propagules end with March."];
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
