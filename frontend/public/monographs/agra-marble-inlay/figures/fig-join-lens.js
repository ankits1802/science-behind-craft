BP.figure('fig-join-lens', function (fig, kit) {
  'use strict';
  var stage = fig.querySelector('.ln-ph');
  var ring = fig.querySelector('.ln-ring');
  var bar = fig.querySelector('.ln-keys');
  if (!stage || !ring || !bar) return;
  var photo = stage.querySelector('img');
  var views = Array.prototype.slice.call(fig.querySelectorAll('.ln-view'));
  var buttons = Array.prototype.slice.call(bar.querySelectorAll('button'));
  var full = stage.getAttribute('data-full');
  var W = 960;
  var H = 640;
  var dragging = false;

  function clamp(value) { return Math.max(0, Math.min(100, value)); }

  function place(px, py) {
    var fx = Math.max(0, Math.min(1, px / W));
    var fy = Math.max(0, Math.min(1, py / H));
    ring.style.insetInlineStart = (fx * 100).toFixed(2) + '%';
    ring.style.insetBlockStart = (fy * 100).toFixed(2) + '%';
    views.forEach(function (view) {
      var z = parseFloat(view.getAttribute('data-z'));
      var zh = z * H / W;
      view.style.backgroundSize = (z * 100) + '% auto';
      view.style.backgroundPosition = clamp((fx * z - 0.5) / (z - 1) * 100).toFixed(2) + '% ' + clamp((fy * zh - 0.5) / (zh - 1) * 100).toFixed(2) + '%';
    });
  }

  function choose(target) {
    buttons.forEach(function (button) { button.setAttribute('aria-pressed', String(button === target)); });
  }

  function focusable(target) {
    buttons.forEach(function (button) { button.tabIndex = button === target ? 0 : -1; });
  }

  function at(event) {
    var box = photo.getBoundingClientRect();
    if (!box.width || !box.height) return null;
    return { x: (event.clientX - box.left) / box.width * W, y: (event.clientY - box.top) / box.height * H };
  }

  buttons.forEach(function (button) {
    button.addEventListener('click', function () {
      place(parseFloat(button.getAttribute('data-x')), parseFloat(button.getAttribute('data-y')));
      choose(button);
      focusable(button);
      kit.say('The lens is on ' + button.textContent.toLowerCase() + '.');
    });
  });

  bar.addEventListener('keydown', function (event) {
    var index = buttons.indexOf(document.activeElement);
    if (index < 0) return;
    var to = index;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') to = (index + 1) % buttons.length;
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') to = (index - 1 + buttons.length) % buttons.length;
    else if (event.key === 'Home') to = 0;
    else if (event.key === 'End') to = buttons.length - 1;
    else return;
    event.preventDefault();
    focusable(buttons[to]);
    buttons[to].focus();
  });

  stage.addEventListener('click', function (event) {
    var point = at(event);
    if (!point) return;
    place(point.x, point.y);
    choose(null);
    kit.say('The lens is where you pressed the photograph.');
  });

  stage.addEventListener('pointerdown', function (event) {
    if (event.pointerType === 'mouse' && event.button === 0) dragging = true;
  });
  stage.addEventListener('pointermove', function (event) {
    if (!dragging) return;
    var point = at(event);
    if (point) place(point.x, point.y);
  });
  window.addEventListener('pointerup', function () { dragging = false; });

  views.forEach(function (view) { view.style.backgroundImage = 'url("' + full + '")'; });
  var first = buttons[0];
  place(parseFloat(first.getAttribute('data-x')), parseFloat(first.getAttribute('data-y')));
  focusable(first);
  bar.hidden = false;
});
