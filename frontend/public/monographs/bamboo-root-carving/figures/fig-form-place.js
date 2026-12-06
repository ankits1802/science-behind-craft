BP.figure('fig-form-place', function (fig, kit) {
  'use strict';
  var svg = fig.querySelector('.fp-draw svg');
  var face = svg && svg.querySelector('[data-face]');
  var wrap = svg && svg.querySelector('.fp-rootwrap');
  var buttons = Array.prototype.slice.call(fig.querySelectorAll('.fp-key button'));
  if (!svg || !face || !wrap || !buttons.length) return;
  var rules = {};
  Array.prototype.forEach.call(fig.querySelectorAll('.fp-rules li'), function (li) { rules[li.getAttribute('data-rule')] = li; });
  var BODY = [[366,180],[412,265],[408,277],[403,294],[398,308],[390,327],[380,353],[366,378],[357,394],[342,412],[325,430],[315,439],[305,448],[300,454],[295,466],[292,484],[285,504],[279,520],[267,537],[250,552],[237,562],[220,568],[202,568],[190,566],[180,558],[170,547],[161,535],[158,521],[154,509],[150,493],[148,477],[149,460],[149,442],[152,423],[154,408],[156,392],[159,373],[163,358],[168,349],[176,340],[187,331],[200,322],[213,308],[219,293],[225,278],[232,263],[244,251],[260,238],[279,227],[301,215]];
  var OVER = [[349,316],[349,327],[349,337],[349,347],[348,356],[347,366],[347,376],[347,387],[348,399],[339,327],[339,339],[338,351],[336,361],[334,371],[332,382],[331,392],[330,404],[330,417],[328,341],[328,354],[327,366],[324,376],[322,385],[319,395],[317,405],[316,417],[316,431],[312,376],[312,385],[311,394],[310,402],[309,410],[308,417],[308,426],[307,434],[308,444]];
  var OVAL = [[217, 316], [256, 322], [282, 352], [290, 392], [289, 433], [283, 462], [270, 494], [245, 510], [217, 516], [190, 512], [168, 495], [156, 462], [150, 433], [150, 392], [156, 352], [178, 322]];
  var NECK = [[174, 521], [286, 521], [172, 553], [288, 553]];
  var NECK_TOP = 471;
  var CX = 220;
  var CY = 416;
  var REST = 0.75;
  var NAMES = { fit: 'On the rhizome', over: 'Roots kept', neck: 'Neck above the cut end' };
  var MOVES = { up: 'Moved up', down: 'Moved down', small: 'Face made smaller', large: 'Face made larger', rsmall: 'A smaller root, the face scaled with it', rlarge: 'A larger root, the face scaled with it', rest: 'The carvers’ placing', drag: 'Moved' };
  var st = { dx: 0, dy: 0, s: REST, rs: 1 };

  function inside(p) {
    var c = false;
    for (var i = 0, j = BODY.length - 1; i < BODY.length; j = i++) {
      var a = BODY[i];
      var b = BODY[j];
      if ((a[1] > p[1]) !== (b[1] > p[1]) && p[0] < (b[0] - a[0]) * (p[1] - a[1]) / (b[1] - a[1]) + a[0]) c = !c;
    }
    return c;
  }
  function at(p) { return [CX + (p[0] - CX) * st.s + st.dx, CY + (p[1] - CY) * st.s + st.dy]; }
  function clear(q) { return OVER.every(function (o) { return Math.abs(o[0] - q[0]) + Math.abs(o[1] - q[1]) > 12; }); }
  function judge() {
    return {
      fit: OVAL.every(function (p) { return inside(at(p)); }),
      over: OVAL.every(function (p) { return clear(at(p)); }),
      neck: NECK.every(function (p) { var q = at(p); return q[1] >= NECK_TOP && inside(q); })
    };
  }
  function scaled(k, dx, dy) { return 'translate(' + dx.toFixed(1) + ' ' + dy.toFixed(1) + ') translate(' + CX + ' ' + CY + ') scale(' + k.toFixed(3) + ') translate(' + (-CX) + ' ' + (-CY) + ')'; }
  function draw() {
    wrap.setAttribute('transform', scaled(st.rs, 0, 0));
    face.setAttribute('transform', scaled(st.s * st.rs, st.dx * st.rs, st.dy * st.rs));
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
    else if (move === 'small') st.s = Math.max(0.45, Math.round((st.s - 0.1) * 100) / 100);
    else if (move === 'large') st.s = Math.min(1.25, Math.round((st.s + 0.1) * 100) / 100);
    else if (move === 'rsmall') st.rs = Math.max(0.6, Math.round((st.rs - 0.1) * 10) / 10);
    else if (move === 'rlarge') st.rs = Math.min(1.1, Math.round((st.rs + 0.1) * 10) / 10);
    else { st.dx = 0; st.dy = 0; st.s = REST; st.rs = 1; }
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
    st.dx = Math.max(-80, Math.min(80, drag.dx + (p.x - drag.x) / st.rs));
    st.dy = Math.max(-120, Math.min(120, drag.dy + (p.y - drag.y) / st.rs));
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
