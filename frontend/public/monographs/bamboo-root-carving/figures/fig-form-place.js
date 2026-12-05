BP.figure('fig-form-place', function (fig, kit) {
  'use strict';
  var svg = fig.querySelector('.fp-draw svg');
  var face = svg && svg.querySelector('[data-face]');
  var buttons = Array.prototype.slice.call(fig.querySelectorAll('.fp-key button'));
  if (!svg || !face || !buttons.length) return;
  var rules = {};
  Array.prototype.forEach.call(fig.querySelectorAll('.fp-rules li'), function (li) { rules[li.getAttribute('data-rule')] = li; });
  var BODY = [[168, 760], [165, 640], [160, 600], [165, 560], [170, 530], [152, 500], [146, 450], [146, 390], [155, 345], [180, 318], [225, 310], [268, 318], [295, 345], [302, 400], [300, 460], [292, 505], [290, 540], [295, 600], [290, 630], [300, 700], [305, 760], [235, 766]];
  var CROWN = [[146, 390], [155, 345], [180, 318], [225, 310], [268, 318], [295, 345], [302, 400]];
  var OVAL = [[217, 316], [256, 322], [282, 352], [290, 392], [289, 433], [283, 462], [270, 494], [245, 510], [217, 516], [190, 512], [168, 495], [156, 462], [150, 433], [150, 392], [156, 352], [178, 322]];
  var NECK = [[174, 521], [286, 521], [172, 553], [288, 553]];
  var HAIR = [[156, 352], [187, 332], [218, 326], [249, 332], [282, 352]];
  var CX = 220;
  var CY = 416;
  var NAMES = { fit: 'Inside the root', hair: 'Fine roots kept', neck: 'Neck on the column' };
  var MOVES = { up: 'Moved up', down: 'Moved down', small: 'Made smaller', large: 'Made larger', rest: 'The carver’s placing', drag: 'Moved' };
  var st = { dx: 0, dy: 0, s: 1 };

  function inside(p) {
    var c = false;
    for (var i = 0, j = BODY.length - 1; i < BODY.length; j = i++) {
      var a = BODY[i];
      var b = BODY[j];
      if ((a[1] > p[1]) !== (b[1] > p[1]) && p[0] < (b[0] - a[0]) * (p[1] - a[1]) / (b[1] - a[1]) + a[0]) c = !c;
    }
    return c;
  }
  function crownY(x) {
    for (var i = 1; i < CROWN.length; i++) {
      var a = CROWN[i - 1];
      var b = CROWN[i];
      if (x <= b[0]) return a[1] + (b[1] - a[1]) * Math.max(0, x - a[0]) / (b[0] - a[0]);
    }
    return CROWN[CROWN.length - 1][1];
  }
  function at(p) { return [CX + (p[0] - CX) * st.s + st.dx, CY + (p[1] - CY) * st.s + st.dy]; }
  function judge() {
    return {
      fit: OVAL.every(function (p) { return inside(at(p)); }),
      hair: HAIR.every(function (p) { var q = at(p); return q[1] >= crownY(q[0]); }),
      neck: NECK.every(function (p) { var q = at(p); return q[1] >= 505 && q[1] <= 600 && inside(q); })
    };
  }
  function draw() {
    face.setAttribute('transform', 'translate(' + st.dx.toFixed(1) + ' ' + st.dy.toFixed(1) + ') translate(' + CX + ' ' + CY + ') scale(' + st.s.toFixed(2) + ') translate(' + (-CX) + ' ' + (-CY) + ')');
    var verdict = judge();
    var bad = [];
    Object.keys(NAMES).forEach(function (key) {
      var ok = verdict[key];
      if (!ok) bad.push(key);
      var li = rules[key];
      if (!li) return;
      li.setAttribute('data-ok', String(ok));
      var word = li.querySelector('.fp-st');
      if (word) word.textContent = ok ? 'holds' : 'breaks';
    });
    svg.setAttribute('data-bad', bad.join(' '));
    return verdict;
  }
  function report(move) {
    var verdict = draw();
    var parts = Object.keys(NAMES).map(function (key) { return NAMES[key] + (verdict[key] ? ' holds' : ' breaks'); });
    kit.say(MOVES[move] + ': ' + parts.join('; ') + '.');
  }
  function act(move) {
    if (move === 'up') st.dy = Math.max(-120, st.dy - 12);
    else if (move === 'down') st.dy = Math.min(120, st.dy + 12);
    else if (move === 'small') st.s = Math.max(0.6, Math.round((st.s - 0.1) * 10) / 10);
    else if (move === 'large') st.s = Math.min(1.5, Math.round((st.s + 0.1) * 10) / 10);
    else { st.dx = 0; st.dy = 0; st.s = 1; }
    report(move);
  }
  buttons.forEach(function (b, i) {
    b.addEventListener('click', function () { act(b.getAttribute('data-move')); });
    b.addEventListener('keydown', function (e) {
      var next = null;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = buttons[(i + 1) % buttons.length];
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = buttons[(i + buttons.length - 1) % buttons.length];
      else if (e.key === 'Home') next = buttons[0];
      else if (e.key === 'End') next = buttons[buttons.length - 1];
      if (!next) return;
      e.preventDefault();
      buttons.forEach(function (o) { o.tabIndex = o === next ? 0 : -1; });
      next.focus();
    });
  });

  var drag = null;
  function point(e) {
    var m = svg.getScreenCTM();
    if (!m) return null;
    var p = svg.createSVGPoint();
    p.x = e.clientX;
    p.y = e.clientY;
    return p.matrixTransform(m.inverse());
  }
  face.addEventListener('pointerdown', function (e) {
    var p = point(e);
    if (!p) return;
    drag = { x: p.x, y: p.y, dx: st.dx, dy: st.dy };
    face.classList.add('drag');
    if (face.setPointerCapture) face.setPointerCapture(e.pointerId);
    e.preventDefault();
  });
  face.addEventListener('pointermove', function (e) {
    if (!drag) return;
    var p = point(e);
    if (!p) return;
    st.dx = Math.max(-80, Math.min(80, drag.dx + p.x - drag.x));
    st.dy = Math.max(-120, Math.min(120, drag.dy + p.y - drag.y));
    draw();
  });
  function end() {
    if (!drag) return;
    drag = null;
    face.classList.remove('drag');
    report('drag');
  }
  face.addEventListener('pointerup', end);
  face.addEventListener('pointercancel', end);
});
