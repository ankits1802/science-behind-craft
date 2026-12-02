BP.figure('fig-gi-pot', function (fig, kit) {
  'use strict';
  var stage = fig.querySelector('[data-stage]');
  var pinLayer = fig.querySelector('.gp-pins');
  var status = fig.querySelector('[data-fig-status]');
  var keys = Array.prototype.slice.call(fig.querySelectorAll('button[data-pin]'));
  var items = Array.prototype.slice.call(fig.querySelectorAll('.gp-claims li'));
  var play = fig.querySelector('[data-play]');
  var PINS = [
    { n: 1, phi: 0.35, y: 0.80 },
    { n: 2, phi: 2.4, y: 1.60 },
    { n: 3, phi: -0.5, y: 1.22 },
    { n: 4, phi: -2.6, y: 1.86 },
    { n: 5, phi: 1.45, y: 0.36 }
  ];
  var SPEED = 0.32;
  var view = { angle: 0, from: 0, to: 0, start: 0, turning: false, playing: false, inView: false, held: false, focused: false, drag: null, current: 0, live: false };
  var three = null;

  function profile() {
    var pts = [[0, 0], [0.30, 0], [0.31, 0.025], [0.29, 0.10], [0.25, 0.17], [0.22, 0.215]];
    for (var a = -70; a <= 72; a += 6) {
      var t = a * Math.PI / 180;
      pts.push([0.62 * Math.cos(t), 0.82 + 0.62 * Math.sin(t)]);
    }
    return pts.concat([[0.17, 1.46], [0.155, 1.54], [0.155, 1.64], [0.17, 1.74], [0.21, 1.83], [0.245, 1.885], [0.25, 1.90]]);
  }
  var PROFILE = profile();

  function radiusAt(y) {
    for (var i = 1; i < PROFILE.length; i++) {
      var a = PROFILE[i - 1], b = PROFILE[i];
      if (y >= a[1] && y <= b[1] && b[1] > a[1]) return a[0] + (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]);
    }
    return PROFILE[PROFILE.length - 1][0];
  }

  function arcTable() {
    var s = [0];
    for (var i = 1; i < PROFILE.length; i++) s.push(s[i - 1] + Math.hypot(PROFILE[i][0] - PROFILE[i - 1][0], PROFILE[i][1] - PROFILE[i - 1][1]));
    return s;
  }
  var ARC = arcTable();
  var LENGTH = ARC[ARC.length - 1];

  function arcAtY(y) {
    for (var i = 1; i < PROFILE.length; i++) {
      var a = PROFILE[i - 1], b = PROFILE[i];
      if (y >= a[1] && y <= b[1] && b[1] > a[1]) return ARC[i - 1] + (ARC[i] - ARC[i - 1]) * (y - a[1]) / (b[1] - a[1]);
    }
    return y <= 0 ? ARC[1] : LENGTH;
  }

  function pointAtArc(s) {
    for (var i = 1; i < ARC.length; i++) {
      if (s <= ARC[i]) {
        var k = (s - ARC[i - 1]) / ((ARC[i] - ARC[i - 1]) || 1);
        return [PROFILE[i - 1][0] + (PROFILE[i][0] - PROFILE[i - 1][0]) * k, PROFILE[i - 1][1] + (PROFILE[i][1] - PROFILE[i - 1][1]) * k];
      }
    }
    return PROFILE[PROFILE.length - 1];
  }

  function sentenceOf(item) {
    var s = item.querySelector('.s');
    if (!s) return '';
    var copy = s.cloneNode(true);
    Array.prototype.slice.call(copy.querySelectorAll('.kcite')).forEach(function (el) { el.parentNode.removeChild(el); });
    return copy.textContent.replace(/\s+/g, ' ').trim();
  }

  function wrap(angle) {
    while (angle > Math.PI) angle -= Math.PI * 2;
    while (angle < -Math.PI) angle += Math.PI * 2;
    return angle;
  }

  function setPlaying(on) {
    view.playing = on && view.live && !kit.reduced();
    if (play) {
      play.textContent = view.playing ? 'Pause' : 'Play';
      play.setAttribute('aria-pressed', String(view.playing));
    }
    if (status) status.setAttribute('aria-live', view.playing ? 'off' : 'polite');
    wake();
  }

  function select(n) {
    view.current = n;
    keys.forEach(function (key) { key.setAttribute('aria-pressed', String(Number(key.getAttribute('data-pin')) === n)); });
    items.forEach(function (item) { item.classList.toggle('is-on', Number(item.getAttribute('data-pin')) === n); });
    var pin = PINS[n - 1];
    var item = items[n - 1];
    if (view.live) {
      setPlaying(false);
      turnTo(-pin.phi);
    }
    kit.say('Pin ' + n + ' of ' + PINS.length + ': ' + sentenceOf(item));
  }

  function turnTo(target) {
    if (kit.reduced()) {
      view.angle = target;
      view.turning = false;
    } else {
      view.from = view.angle;
      view.to = view.angle + wrap(target - view.angle);
      view.start = 0;
      view.turning = true;
    }
    wake();
  }

  keys.forEach(function (key, at) {
    key.addEventListener('click', function () { select(Number(key.getAttribute('data-pin'))); });
    key.addEventListener('keydown', function (event) {
      var last = keys.length - 1;
      var next = { ArrowRight: at === last ? 0 : at + 1, ArrowDown: at === last ? 0 : at + 1, ArrowLeft: at === 0 ? last : at - 1, ArrowUp: at === 0 ? last : at - 1, Home: 0, End: last }[event.key];
      if (next === undefined) return;
      event.preventDefault();
      keys.forEach(function (each, index) { each.tabIndex = index === next ? 0 : -1; });
      keys[next].focus();
    });
  });

  fig.addEventListener('focusin', function () { view.focused = true; });
  fig.addEventListener('focusout', function (event) { if (!fig.contains(event.relatedTarget)) { view.focused = false; wake(); } });

  if (play) play.addEventListener('click', function () { setPlaying(!view.playing); });

  var frame = 0;
  var last = 0;
  function wake() {
    if (!three || !view.inView || frame) return;
    last = 0;
    frame = requestAnimationFrame(tick);
  }

  function tick(time) {
    frame = 0;
    var dt = last ? Math.min((time - last) / 1000, 0.1) : 0;
    last = time;
    var moving = false;
    if (view.turning) {
      if (!view.start) view.start = time;
      var k = Math.min((time - view.start) / 700, 1);
      var e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
      view.angle = view.from + (view.to - view.from) * e;
      if (k >= 1) view.turning = false;
      moving = true;
    } else if (view.playing && !view.held && !view.focused && !view.drag && !kit.reduced()) {
      view.angle = wrap(view.angle + SPEED * dt);
      moving = true;
    }
    draw();
    if (moving && view.inView) {
      frame = requestAnimationFrame(tick);
    }
  }

  function draw() {
    if (!three) return;
    var T = three.T;
    three.group.rotation.y = view.angle;
    three.group.updateMatrixWorld();
    three.renderer.render(three.scene, three.camera);
    PINS.forEach(function (pin, i) {
      var r = radiusAt(pin.y);
      var v = new T.Vector3(r * Math.sin(pin.phi), pin.y, r * Math.cos(pin.phi));
      v.applyMatrix4(three.group.matrixWorld).project(three.camera);
      var el = three.pins[i];
      el.style.transform = 'translate(' + ((v.x + 1) / 2 * three.w).toFixed(1) + 'px, ' + ((1 - v.y) / 2 * three.h).toFixed(1) + 'px)';
      el.classList.toggle('is-back', Math.cos(pin.phi + view.angle) < 0);
      el.classList.toggle('is-on', view.current === pin.n);
    });
  }

  function paintSurface(T, colours) {
    var W = 1024, H = 512;
    var canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    var ctx = canvas.getContext('2d');
    var ky = H / LENGTH;
    function rowOf(y) { return (1 - arcAtY(y) / LENGTH) * H; }
    function kx(y) { return W / (2 * Math.PI * Math.max(radiusAt(y), 0.05)); }
    function band(y0, y1, colour) {
      ctx.fillStyle = colour;
      var top = rowOf(y1), bottom = rowOf(y0);
      ctx.fillRect(0, top, W, bottom - top);
    }
    function around(step, offset, fn) {
      for (var d = offset; d < 360; d += step) {
        var x = d / 360 * W;
        fn(x);
        if (x < 60) fn(x + W);
        if (x > W - 60) fn(x - W);
      }
    }
    ctx.fillStyle = colours.white;
    ctx.fillRect(0, 0, W, H);
    band(0.52, 1.12, colours.cobalt);
    band(1.42, 1.80, colours.turquoise);
    band(1.80, 2.0, colours.cobalt);
    band(0.505, 0.525, colours.turquoise);
    band(1.115, 1.135, colours.turquoise);
    band(1.585, 1.615, colours.cobalt);
    band(0.09, 0.11, colours.cobalt);
    var ry = rowOf(0.82), rkx = kx(0.82), u = 1 / 150;
    around(36, 18, function (x) {
      ctx.fillStyle = colours.white;
      for (var k = 0; k < 8; k++) {
        var a = k * Math.PI / 4;
        ctx.beginPath();
        ctx.ellipse(x + Math.sin(a) * 11 * u * rkx, ry - Math.cos(a) * 11 * u * ky, 4.2 * u * rkx, 4.2 * u * ky, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = colours.turquoise;
      ctx.beginPath();
      ctx.ellipse(x, ry, 4.6 * u * rkx, 4.6 * u * ky, 0, 0, Math.PI * 2);
      ctx.fill();
    });
    var by = rowOf(0.30), ty = rowOf(0.47), hw = 9 * u * kx(0.30);
    around(30, 0, function (x) {
      ctx.fillStyle = colours.cobalt;
      ctx.beginPath();
      ctx.moveTo(x - hw, by);
      ctx.quadraticCurveTo(x - hw, (by + ty) / 2, x, ty);
      ctx.quadraticCurveTo(x + hw, (by + ty) / 2, x + hw, by);
      ctx.closePath();
      ctx.fill();
    });
    var dy = rowOf(1.27), dk = kx(1.27);
    around(30, 15, function (x) {
      ctx.fillStyle = colours.cobalt;
      ctx.beginPath();
      ctx.ellipse(x, dy, 3.2 * u * dk, 3.2 * u * ky, 0, 0, Math.PI * 2);
      ctx.fill();
    });
    var zTop = rowOf(1.74), zBottom = rowOf(1.66);
    ctx.strokeStyle = colours.white;
    ctx.lineWidth = 2.2 * u * ky;
    ctx.lineJoin = 'round';
    ctx.beginPath();
    for (var z = 0; z <= 30; z++) {
      var zx = z / 30 * W;
      if (z === 0) ctx.moveTo(zx, zTop); else ctx.lineTo(zx, z % 2 ? zBottom : zTop);
    }
    ctx.stroke();
    var texture = new T.CanvasTexture(canvas);
    texture.colorSpace = T.SRGBColorSpace;
    return texture;
  }

  function colour(token) {
    var probe = document.createElement('span');
    probe.style.display = 'none';
    probe.style.color = 'var(' + token + ')';
    stage.appendChild(probe);
    var value = getComputedStyle(probe).color;
    stage.removeChild(probe);
    return value;
  }

  function still() {
    view.live = false;
    view.playing = false;
    stage.removeAttribute('data-live');
    stage.setAttribute('data-gl', 'still');
    if (play) play.hidden = true;
    if (three) {
      try { three.renderer.dispose(); } catch (error) { three = null; }
    }
    Array.prototype.slice.call(stage.querySelectorAll('canvas')).forEach(function (canvas) { canvas.parentNode.removeChild(canvas); });
    pinLayer.innerHTML = '';
    three = null;
  }

  function drawn() {
    var gl = three.renderer.getContext();
    var v = new three.T.Vector3(0, 0.82, 0).project(three.camera);
    var width = gl.drawingBufferWidth, height = gl.drawingBufferHeight;
    var x = Math.round((v.x + 1) / 2 * width), y = Math.round((v.y + 1) / 2 * height);
    if (!width || !height || x < 0 || y < 0 || x >= width || y >= height) return false;
    var pixel = new Uint8Array(4);
    gl.readPixels(x, y, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, pixel);
    return pixel[3] > 200;
  }

  function goLive() {
    if (view.live || !three || !three.w || !three.h) return;
    if (!drawn()) { still(); return; }
    view.live = true;
    stage.setAttribute('data-live', '');
    stage.setAttribute('data-gl', 'live');
    if (play) play.hidden = kit.reduced();
    setPlaying(!kit.reduced());
  }

  function build(T) {
    var colours = { white: colour('--dye-quartz-white'), cobalt: colour('--dye-cobalt'), turquoise: colour('--dye-copper-turquoise') };
    if (!colours.white || !colours.cobalt || !colours.turquoise) return;
    var probe = document.createElement('canvas');
    if (!(probe.getContext('webgl2') || probe.getContext('webgl'))) return;
    var renderer = new T.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearAlpha(0);
    var canvas = renderer.domElement;
    canvas.setAttribute('aria-hidden', 'true');
    canvas.addEventListener('webglcontextlost', function (event) { event.preventDefault(); still(); });
    stage.insertBefore(canvas, pinLayer);
    var scene = new T.Scene();
    var halfW = 328 / 150 / 2, halfH = 352 / 150 / 2, cy = (336 - 176) / 150, lift = 0.2;
    var camera = new T.OrthographicCamera(-halfW, halfW, halfH, -halfH, 0.1, 40);
    camera.position.set(0, cy + 10 * Math.sin(lift), 10 * Math.cos(lift));
    camera.lookAt(0, cy, 0);
    var steps = 96, points = [];
    for (var i = 0; i <= steps; i++) {
      var p = pointAtArc(LENGTH * i / steps);
      points.push(new T.Vector2(Math.max(p[0], 0.0001), p[1]));
    }
    var geometry = new T.LatheGeometry(points, 128);
    var outer = new T.Mesh(geometry, new T.MeshStandardMaterial({ map: paintSurface(T, colours), roughness: 0.38, metalness: 0 }));
    var inner = new T.Mesh(geometry, new T.MeshStandardMaterial({ color: new T.Color(colours.white), roughness: 0.45, metalness: 0, side: T.BackSide }));
    var group = new T.Group();
    group.add(outer);
    group.add(inner);
    scene.add(group);
    scene.add(new T.HemisphereLight(new T.Color(1, 1, 1), new T.Color(0.5, 0.48, 0.45), 1.5));
    var sun = new T.DirectionalLight(new T.Color(1, 1, 1), 2.2);
    sun.position.set(-2, 3, 4);
    scene.add(sun);
    var pins = PINS.map(function (pin) {
      var el = document.createElement('span');
      el.className = 'gp-pin';
      el.textContent = String(pin.n);
      pinLayer.appendChild(el);
      return el;
    });
    three = { T: T, renderer: renderer, scene: scene, camera: camera, group: group, pins: pins, w: 0, h: 0 };
    function size() {
      if (!three) return;
      var w = stage.clientWidth, h = stage.clientHeight;
      if (!w || !h) return;
      three.w = w;
      three.h = h;
      renderer.setSize(w, h, false);
      draw();
      goLive();
    }
    if ('ResizeObserver' in window) new ResizeObserver(size).observe(stage);
    stage.addEventListener('pointerenter', function () { view.held = true; });
    stage.addEventListener('pointerleave', function () { view.held = false; wake(); });
    stage.addEventListener('pointerdown', function (event) {
      if (!view.live) return;
      view.drag = { x: event.clientX, angle: view.angle };
      view.turning = false;
      if (stage.setPointerCapture) stage.setPointerCapture(event.pointerId);
    });
    stage.addEventListener('pointermove', function (event) {
      if (!view.drag) return;
      view.angle = wrap(view.drag.angle + (event.clientX - view.drag.x) * 0.012);
      if (view.inView) draw();
    });
    function release() { view.drag = null; wake(); }
    stage.addEventListener('pointerup', release);
    stage.addEventListener('pointercancel', release);
    size();
  }

  kit.seen(function (shown) {
    view.inView = shown;
    if (shown) wake();
    else if (frame) { cancelAnimationFrame(frame); frame = 0; }
  });

  kit.onMotion(function () {
    if (play) play.hidden = !view.live || kit.reduced();
    if (kit.reduced()) setPlaying(false);
  });

  kit.need('three').then(function () {
    if (window.THREE) {
      try { build(window.THREE); } catch (error) { still(); }
    }
  }, function () {});
});
