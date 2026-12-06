BP.figure('fig-form-place', function (fig, kit) {
  'use strict';
  var svg = fig.querySelector('.fp-draw svg');
  var face = svg && svg.querySelector('[data-face]');
  var wrap = svg && svg.querySelector('.fp-rootwrap');
  var buttons = Array.prototype.slice.call(fig.querySelectorAll('.fp-key button'));
  if (!svg || !face || !wrap || !buttons.length) return;
  var rules = {};
  Array.prototype.forEach.call(fig.querySelectorAll('.fp-rules li'), function (li) { rules[li.getAttribute('data-rule')] = li; });
  var BODY = [[514,233],[486,235],[451,247],[416,259],[381,269],[346,279],[311,290],[282,303],[245,315],[206,331],[179,350],[164,374],[147,402],[132,430],[122,458],[118,487],[121,514],[136,538],[164,550],[193,552],[221,545],[241,528],[251,506],[268,485],[291,471],[314,458],[338,443],[366,423],[396,403],[430,387],[465,377],[493,373],[514,371]];
  var BUD = [[263,338],[254,353],[235,364],[212,367],[191,359],[179,343],[182,328],[195,315],[213,308],[234,311],[251,322]];
  var OVER = [[431,367],[426,376],[421,386],[416,395],[409,404],[402,414],[395,423],[388,430],[381,437],[374,444],[367,450],[359,456],[352,462],[415,374],[409,383],[403,393],[398,402],[391,410],[384,418],[377,426],[370,433],[363,440],[356,447],[347,452],[339,458],[331,464],[398,371],[393,379],[389,387],[384,395],[378,403],[372,411],[366,419],[359,426],[352,433],[345,440],[336,445],[327,451],[318,457],[382,378],[379,386],[376,394],[373,402],[368,409],[362,416],[357,423],[351,429],[344,435],[338,441],[364,392],[360,399],[356,406],[352,413],[346,420],[340,426],[333,433],[326,438],[319,444],[311,450],[440,396],[432,405],[425,413],[417,422],[410,429],[403,436],[396,443],[389,450],[382,458],[375,465]];
  var OVAL = [[217, 316], [256, 322], [282, 352], [290, 392], [289, 433], [283, 462], [270, 494], [245, 510], [217, 516], [190, 512], [168, 495], [156, 462], [150, 433], [150, 392], [156, 352], [178, 322]];
  var NECK = [[174, 521], [286, 521], [172, 553], [288, 553]];
  var CUT = [[247,511],[238,531],[219,546],[191,552],[161,549],[137,538],[122,518],[121,497],[136,485],[160,479],[186,478],[213,480],[234,489],[244,500]];
  var NECK_TOP = 458;
  var CX = 220;
  var CY = 416;
  var REST = 0.45;
  var NAMES = { fit: 'On the rhizome', over: 'Roots kept', neck: 'Neck above the cut end' };
  var MOVES = { up: 'Moved up', down: 'Moved down', small: 'Face made smaller', large: 'Face made larger', rsmall: 'A smaller root, the face scaled with it', rlarge: 'A larger root, the face scaled with it', rest: 'The carvers’ placing', drag: 'Moved' };
  var st = { dx: 0, dy: 0, s: REST, rs: 1 };

  function within(p, poly) {
    var c = false;
    for (var i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      var a = poly[i];
      var b = poly[j];
      if ((a[1] > p[1]) !== (b[1] > p[1]) && p[0] < (b[0] - a[0]) * (p[1] - a[1]) / (b[1] - a[1]) + a[0]) c = !c;
    }
    return c;
  }
  function inside(p) { return within(p, BODY); }
  function at(p) { return [CX + (p[0] - CX) * st.s + st.dx, CY + (p[1] - CY) * st.s + st.dy]; }
  function clear(q) { return OVER.every(function (o) { return Math.abs(o[0] - q[0]) + Math.abs(o[1] - q[1]) > 12; }); }
  function judge() {
    return {
      fit: (function () { var ring = OVAL.map(at); return ring.every(function (q) { return inside(q) && !within(q, BUD); }) && BUD.every(function (b) { return !within(b, ring); }); })(),
      over: OVAL.every(function (p) { return clear(at(p)); }),
      neck: NECK.every(function (p) { var q = at(p); return q[1] >= NECK_TOP && inside(q) && !within(q, CUT); })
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
    else if (move === 'small') st.s = Math.max(0.3, Math.round((st.s - 0.06) * 100) / 100);
    else if (move === 'large') st.s = Math.min(0.8, Math.round((st.s + 0.06) * 100) / 100);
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
