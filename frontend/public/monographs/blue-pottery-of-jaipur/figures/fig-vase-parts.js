BP.figure('fig-vase-parts', function (fig, kit) {
  'use strict';
  var stage = fig.querySelector('.vp-stage');
  var viewButtons = Array.prototype.slice.call(fig.querySelectorAll('button[data-view]'));
  var wayButtons = Array.prototype.slice.call(fig.querySelectorAll('button[data-way]'));
  var state = { view: 'apart', way: 'base' };
  var gl = null;
  var said = {
    apart: 'Apart: a neck and a base turned on the wheel, and two halves pressed in moulds.',
    joined: 'Joined: the four parts joined with dough, the wetted seams dashed.',
    base: 'The base turned on the wheel and joined to the body.',
    foot: 'At one workshop: the dried form upside down on the wheel, the foot thrown directly onto it.'
  };

  function choose(buttons, attribute, value) {
    buttons.forEach(function (button) { button.setAttribute('aria-pressed', String(button.getAttribute(attribute) === value)); });
  }

  viewButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      state.view = button.getAttribute('data-view');
      stage.setAttribute('data-view', state.view);
      choose(viewButtons, 'data-view', state.view);
      if (gl) gl.update();
      kit.say(said[state.view]);
    });
  });

  wayButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      state.way = button.getAttribute('data-way');
      stage.setAttribute('data-way', state.way);
      choose(wayButtons, 'data-way', state.way);
      if (gl) gl.update();
      kit.say(said[state.way]);
    });
  });

  function webgl() {
    try {
      var probe = document.createElement('canvas');
      return !!(window.WebGLRenderingContext && (probe.getContext('webgl2') || probe.getContext('webgl')));
    } catch (error) {
      return false;
    }
  }

  function colour(token) {
    var probe = document.createElement('span');
    probe.style.display = 'none';
    probe.style.color = 'var(' + token + ')';
    stage.appendChild(probe);
    var value = window.getComputedStyle(probe).color;
    stage.removeChild(probe);
    return value;
  }

  function build(THREE) {
    var canvas = document.createElement('canvas');
    canvas.className = 'vp-gl';
    canvas.setAttribute('aria-hidden', 'true');
    var renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true, preserveDrawingBuffer: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(30, 328 / 330, 10, 3000);
    camera.position.set(0, 110, 600);
    camera.lookAt(0, 8, 0);
    var sky = new THREE.HemisphereLight(0xffffff, 0x777777, 1.7);
    var sun = new THREE.DirectionalLight(0xffffff, 1.8);
    sun.position.set(-260, 340, 420);
    scene.add(sky);
    scene.add(sun);

    var body = new THREE.MeshStandardMaterial({ color: new THREE.Color(colour('--dye-quartz-white')), roughness: 0.55, metalness: 0, side: THREE.DoubleSide });
    var band = new THREE.MeshStandardMaterial({ color: new THREE.Color(colour('--dye-cobalt')), roughness: 0.45, metalness: 0, side: THREE.DoubleSide });
    var ink = new THREE.MeshBasicMaterial({ color: new THREE.Color(colour('--ink-1')) });
    var table = new THREE.MeshStandardMaterial({ color: new THREE.Color(colour('--raised')), roughness: 1, metalness: 0 });

    function lathe(points, material) {
      return new THREE.Mesh(new THREE.LatheGeometry(points.map(function (p) { return new THREE.Vector2(p[0], p[1]); }), 72), material || body);
    }
    function banded(pieces) {
      var group = new THREE.Group();
      pieces.forEach(function (piece) { group.add(lathe(piece[0], piece[1])); });
      return group;
    }
    var BAND = 0.35;
    function arcPoints(from, to) {
      var points = [];
      for (var i = 0; i <= 18; i += 1) {
        var a = from + (to - from) * i / 18;
        points.push([60 * Math.sin(a), 60 * Math.cos(a)]);
      }
      return points;
    }
    function seam(radius, y) {
      var ring = new THREE.Mesh(new THREE.TorusGeometry(radius, 1.1, 8, 96), ink);
      ring.rotation.x = Math.PI / 2;
      ring.position.y = y;
      return ring;
    }

    var assembly = new THREE.Group();
    scene.add(assembly);
    var parts = {
      neck: banded([[[[16, 57.8], [16, 102], [22.7, 112]], body], [[[22.7, 112], [24, 114]], band]]),
      upper: banded([[arcPoints(Math.PI / 2, Math.PI / 2 - BAND), band], [arcPoints(Math.PI / 2 - BAND, Math.asin(16 / 60)), body]]),
      lower: banded([[arcPoints(Math.PI - Math.asin(22 / 60), Math.PI / 2 + BAND), body], [arcPoints(Math.PI / 2 + BAND, Math.PI / 2), band]]),
      base: lathe([[0, -76], [30, -76], [22, -55.8]])
    };
    Object.keys(parts).forEach(function (key) { assembly.add(parts[key]); });
    var seamNeck = seam(16, 57.8);
    var seamMiddle = seam(60, 0);
    var seamBase = seam(22, -55.8);
    parts.upper.add(seamNeck);
    parts.upper.add(seamMiddle);
    parts.lower.add(seamBase);
    var wheel = new THREE.Mesh(new THREE.CylinderGeometry(118, 118, 8, 72), table);
    wheel.position.y = -118;
    scene.add(wheel);

    var keys = ['neck', 'upper', 'lower', 'base'];
    var now = { neck: 34, upper: 12, lower: -12, base: -34, flip: 0 };
    var running = false;
    var last = 0;
    var visible = false;
    var hovering = false;
    var dragging = false;
    var dragFrom = 0;
    var turnFrom = 0;
    var drawn = false;

    function goal() {
      var apart = state.view === 'apart';
      if (state.way === 'foot') return { neck: 0, upper: 0, lower: 0, base: apart ? -46 : 0, flip: Math.PI };
      return apart ? { neck: 34, upper: 12, lower: -12, base: -34, flip: 0 } : { neck: 0, upper: 0, lower: 0, base: 0, flip: 0 };
    }

    function settled() {
      var target = goal();
      return keys.concat(['flip']).every(function (key) { return Math.abs(target[key] - now[key]) < 0.02; });
    }

    function place() {
      keys.forEach(function (key) { parts[key].position.y = now[key]; });
      assembly.rotation.z = now.flip;
      seamNeck.visible = state.way === 'foot' || state.view === 'joined';
      seamMiddle.visible = seamNeck.visible;
      seamBase.visible = state.view === 'joined';
      wheel.visible = state.way === 'foot';
    }

    function step(dt) {
      var target = goal();
      var k = kit.reduced() ? 1 : 1 - Math.exp(-dt / 140);
      keys.concat(['flip']).forEach(function (key) { now[key] += (target[key] - now[key]) * k; });
      if (!kit.reduced() && !hovering && !dragging) assembly.rotation.y += dt * 0.00025;
      place();
    }

    function wants() {
      if (!visible) return false;
      if (!settled() || dragging) return true;
      return !kit.reduced() && !hovering;
    }

    function frame(time) {
      var dt = last ? Math.min(time - last, 64) : 16;
      last = time;
      step(dt);
      renderer.render(scene, camera);
      if (!drawn) {
        drawn = true;
        stage.setAttribute('data-gl', 'on');
      }
      if (wants()) window.requestAnimationFrame(frame);
      else {
        running = false;
        last = 0;
      }
    }

    function kick() {
      if (running) return;
      running = true;
      window.requestAnimationFrame(frame);
    }

    function size() {
      var width = stage.clientWidth;
      if (!width) return;
      var height = Math.round(width * 330 / 328);
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      kick();
    }

    function recolour() {
      body.color.set(colour('--dye-quartz-white'));
      band.color.set(colour('--dye-cobalt'));
      ink.color.set(colour('--ink-1'));
      table.color.set(colour('--raised'));
      kick();
    }

    canvas.addEventListener('pointerdown', function (event) {
      dragging = true;
      dragFrom = event.clientX;
      turnFrom = assembly.rotation.y;
      try { canvas.setPointerCapture(event.pointerId); } catch (error) { dragging = true; }
      kick();
    });
    canvas.addEventListener('pointermove', function (event) {
      if (!dragging) return;
      assembly.rotation.y = turnFrom + (event.clientX - dragFrom) * 0.012;
      kick();
    });
    function release() {
      dragging = false;
      kick();
    }
    canvas.addEventListener('pointerup', release);
    canvas.addEventListener('pointercancel', release);
    canvas.addEventListener('pointerenter', function () { hovering = true; });
    canvas.addEventListener('pointerleave', function () { hovering = false; kick(); });

    stage.appendChild(canvas);
    assembly.rotation.y = -0.5;
    now = goal();
    place();
    size();
    if ('ResizeObserver' in window) new ResizeObserver(size).observe(stage);
    else window.addEventListener('resize', size);
    if ('MutationObserver' in window) new MutationObserver(recolour).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'data-high-contrast'] });
    if (window.matchMedia) {
      var scheme = window.matchMedia('(prefers-color-scheme: dark)');
      if (scheme.addEventListener) scheme.addEventListener('change', recolour);
    }
    kit.seen(function (inView) {
      visible = inView;
      if (inView) kick();
    });
    kit.onMotion(kick);

    return { update: kick };
  }

  if (!webgl()) return;
  kit.need('three').then(function () {
    if (!window.THREE) return;
    try {
      gl = build(window.THREE);
    } catch (error) {
      gl = null;
      stage.removeAttribute('data-gl');
    }
  }, function () {
    gl = null;
  });
});
