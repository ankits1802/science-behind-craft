/*
 * KalaVigyan scan shelf: the workshop team's 3D scans of real pieces, turned in the reader's hand.
 *
 * A page lists its pieces in a figure as buttons carrying data-scan (the .glb), data-poster (a still of the
 * same view, rendered by .claude/craft-memory/tools/scan-posters.mjs), data-alt and, for a scan that kept the
 * shape but not the colour, data-finish="plain". Without script, or without WebGL, the reader sees the posters
 * and the buttons switch them. With both, the chosen piece loads once the figure is near (the page's figure
 * loader fetches this file), the shelf's other pieces load one at a time in the background after it (not when
 * the reader has asked to save data), and the poster gives way to the scan. Drag or swipe sideways to turn it,
 * pinch or Ctrl+scroll to come closer, arrow keys and + and - on the focused stage; a plain scroll and a vertical
 * swipe still move the page. It turns by itself only when motion is allowed and the reader has not touched it.
 *
 * Needs the kit's three (window.THREE) and three-addons (window.THREE_ADDONS) loaded first.
 * KVScan.shelf(fig, kit) wires a figure; KVScan.still(url, options) renders a poster as a data URL.
 */
(function () {
  'use strict';

  var FOV = 26;
  var LIFT = 0.2;
  var MARGIN = 1.12;
  var TURN_SPEED = 1.1;
  var KEY_TURN = Math.PI / 24;
  var PLAIN = 0xc9c1b5;

  var WEBGL_FILTERS = { 9728: 'NearestFilter', 9729: 'LinearFilter', 9984: 'NearestMipmapNearestFilter', 9985: 'LinearMipmapNearestFilter', 9986: 'NearestMipmapLinearFilter', 9987: 'LinearMipmapLinearFilter' };
  var WEBGL_WRAPPINGS = { 33071: 'ClampToEdgeWrapping', 33648: 'MirroredRepeatWrapping', 10497: 'RepeatWrapping' };

  function libs() {
    if (!window.THREE || !window.THREE_ADDONS) throw new Error('the scan shelf needs the kit three and three-addons first');
    return { T: window.THREE, A: window.THREE_ADDONS };
  }

  function webgl() {
    try {
      var probe = document.createElement('canvas');
      return !!(probe.getContext('webgl2') || probe.getContext('webgl'));
    } catch (error) {
      return false;
    }
  }

  function decodeImage(blob) {
    if (typeof createImageBitmap === 'function') {
      return createImageBitmap(blob, { premultiplyAlpha: 'none', colorSpaceConversion: 'none' }).catch(function () { return viaDataUrl(blob); });
    }
    return viaDataUrl(blob);
  }

  function viaDataUrl(blob) {
    return new Promise(function (done, failed) {
      var reader = new FileReader();
      reader.onload = function () {
        var image = new Image();
        image.onload = function () { done(image); };
        image.onerror = function () { failed(new Error('a scan texture did not decode')); };
        image.src = reader.result;
      };
      reader.onerror = function () { failed(new Error('a scan texture could not be read')); };
      reader.readAsDataURL(blob);
    });
  }

  /* The site's content policy allows no blob: URLs, and GLTFLoader decodes a .glb's own images through one.
     This plugin decodes them from their bytes instead, and sets each texture as GLTFLoader's loadTextureImage does. */
  function bloblessTextures(T) {
    return function (parser) {
      return {
        name: 'KV_blobless_textures',
        loadTexture: function (index) {
          var json = parser.json;
          var def = json.textures[index];
          var image = def && def.source !== undefined ? json.images[def.source] : null;
          if (!image || image.bufferView === undefined) return null;
          var key = 'kv:' + image.bufferView + ':' + def.sampler;
          if (parser.textureCache[key]) return parser.textureCache[key];
          var promise = parser.getDependency('bufferView', image.bufferView).then(function (bytes) {
            return decodeImage(new Blob([bytes], { type: image.mimeType || 'image/jpeg' }));
          }).then(function (decoded) {
            var texture = new T.Texture(decoded);
            var sampler = (json.samplers || {})[def.sampler] || {};
            texture.flipY = false;
            texture.name = def.name || image.name || '';
            texture.magFilter = T[WEBGL_FILTERS[sampler.magFilter]] || T.LinearFilter;
            texture.minFilter = T[WEBGL_FILTERS[sampler.minFilter]] || T.LinearMipmapLinearFilter;
            texture.wrapS = T[WEBGL_WRAPPINGS[sampler.wrapS]] || T.RepeatWrapping;
            texture.wrapT = T[WEBGL_WRAPPINGS[sampler.wrapT]] || T.RepeatWrapping;
            texture.generateMipmaps = texture.minFilter !== T.NearestFilter && texture.minFilter !== T.LinearFilter;
            texture.userData.mimeType = image.mimeType;
            texture.needsUpdate = true;
            parser.associations.set(texture, { textures: index });
            return texture;
          }).catch(function () { return null; });
          parser.textureCache[key] = promise;
          return promise;
        }
      };
    };
  }

  function loaderFor(T, A) {
    var loader = new A.GLTFLoader();
    loader.setMeshoptDecoder(A.MeshoptDecoder);
    loader.register(bloblessTextures(T));
    return loader;
  }

  /* Stands the piece on the ground at the origin and returns its size; a plain scan gets one neutral finish. */
  function settle(T, root, finish) {
    if (finish === 'plain') {
      var plain = new T.MeshStandardMaterial({ color: PLAIN, roughness: 0.72, metalness: 0 });
      root.traverse(function (node) { if (node.isMesh) node.material = plain; });
    }
    root.updateMatrixWorld(true);
    var box = new T.Box3().setFromObject(root);
    var centre = box.getCenter(new T.Vector3());
    root.position.x -= centre.x;
    root.position.z -= centre.z;
    root.position.y -= box.min.y;
    root.updateMatrixWorld(true);
    box.setFromObject(root);
    var sphere = box.getBoundingSphere(new T.Sphere());
    return { box: box, sphere: sphere };
  }

  function stage(T, A, renderer) {
    var scene = new T.Scene();
    var pmrem = new T.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new A.RoomEnvironment(), 0.04).texture;
    pmrem.dispose();
    var key = new T.DirectionalLight(0xffffff, 1.4);
    key.position.set(-2, 3, 2.5);
    scene.add(key);
    scene.add(new T.HemisphereLight(0xffffff, 0x6b625a, 0.35));
    var camera = new T.PerspectiveCamera(FOV, 4 / 3, 0.005, 100);
    return { scene: scene, camera: camera };
  }

  function frontView(T, camera, size, aspect) {
    var radius = size.sphere.radius;
    var vertical = FOV * Math.PI / 360;
    var horizontal = Math.atan(Math.tan(vertical) * aspect);
    var distance = MARGIN * radius / Math.sin(Math.min(vertical, horizontal));
    var target = size.sphere.center.clone();
    camera.aspect = aspect;
    camera.near = Math.max(distance / 200, 0.001);
    camera.far = distance * 20;
    camera.position.set(target.x, target.y + distance * Math.sin(LIFT), target.z + distance * Math.cos(LIFT));
    camera.lookAt(target);
    camera.updateProjectionMatrix();
    return { target: target, distance: distance };
  }

  function makeRenderer(T, canvas, preserve) {
    var renderer = new T.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true, preserveDrawingBuffer: !!preserve });
    renderer.setClearAlpha(0);
    renderer.outputColorSpace = T.SRGBColorSpace;
    renderer.toneMapping = T.NeutralToneMapping || T.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1;
    return renderer;
  }

  /* One still of a scan from the shelf's front view, for its poster. */
  function still(url, options) {
    var o = options || {};
    var L = libs();
    var T = L.T;
    var width = o.width || 1200;
    var height = o.height || 900;
    var canvas = document.createElement('canvas');
    var renderer = makeRenderer(T, canvas, true);
    renderer.setPixelRatio(1);
    renderer.setSize(width, height, false);
    var set = stage(T, L.A, renderer);
    return loaderFor(T, L.A).loadAsync(url).then(function (gltf) {
      var size = settle(T, gltf.scene, o.finish);
      set.scene.add(gltf.scene);
      frontView(T, set.camera, size, width / height);
      renderer.render(set.scene, set.camera);
      var data = canvas.toDataURL(o.type || 'image/webp', o.quality || 0.9);
      renderer.dispose();
      return data;
    });
  }

  function shelf(fig, kit) {
    var L;
    try { L = libs(); } catch (error) { return; }
    var T = L.T;
    var A = L.A;
    var stageEl = fig.querySelector('[data-stage]');
    var poster = stageEl && stageEl.querySelector('img');
    var buttons = Array.prototype.slice.call(fig.querySelectorAll('button[data-scan]'));
    var reset = fig.querySelector('[data-reset]');
    var play = fig.querySelector('[data-play]');
    var controlsRow = fig.querySelector('[data-scan-controls]');
    if (!stageEl || !poster || !buttons.length) return;

    var saveData = !!(navigator.connection && navigator.connection.saveData);
    var view = { current: 0, live: false, inView: false, touched: false, playing: false, loading: null, preloading: false };
    var cache = {};
    var three = null;
    var frame = 0;

    function nameOf(button) { return (button.getAttribute('data-name') || button.textContent).replace(/\s+/g, ' ').trim(); }
    function help(button) {
      return nameOf(button) + ': drag or swipe sideways to turn it; pinch or Ctrl+scroll to come closer; on the focused picture, arrow keys turn it and + and − bring it closer.';
    }

    function choose(at, focus) {
      view.current = at;
      buttons.forEach(function (button, index) {
        var on = index === at;
        button.setAttribute('aria-pressed', String(on));
        button.tabIndex = on ? 0 : -1;
      });
      var button = buttons[at];
      var alt = button.getAttribute('data-alt') || nameOf(button);
      poster.src = button.getAttribute('data-poster');
      poster.alt = alt;
      stageEl.setAttribute('aria-label', alt);
      if (focus) button.focus();
      if (three) show(at);
      else kit.say(nameOf(button) + '.');
    }

    buttons.forEach(function (button, at) {
      button.addEventListener('click', function () { choose(at, false); });
      button.addEventListener('keydown', function (event) {
        var last = buttons.length - 1;
        var next = { ArrowRight: at === last ? 0 : at + 1, ArrowDown: at === last ? 0 : at + 1, ArrowLeft: at === 0 ? last : at - 1, ArrowUp: at === 0 ? last : at - 1, Home: 0, End: last }[event.key];
        if (next === undefined) return;
        event.preventDefault();
        choose(next, true);
      });
    });

    function load(at, progress) {
      var url = buttons[at].getAttribute('data-scan');
      if (!cache[url]) {
        cache[url] = loaderFor(T, A).loadAsync(url, progress).then(function (gltf) {
          var root = gltf.scene;
          var size = settle(T, root, buttons[at].getAttribute('data-finish'));
          return { root: root, size: size };
        });
        cache[url].catch(function () { delete cache[url]; });
      }
      return cache[url];
    }

    function backgroundLoad() {
      if (saveData || view.preloading) return;
      view.preloading = true;
      var queue = buttons.map(function (button, at) { return at; }).filter(function (at) { return at !== view.current; });
      (function next() {
        var at = queue.shift();
        if (at === undefined) return;
        load(at).then(next, next);
      })();
    }

    function fallBack() {
      view.live = false;
      setPlaying(false);
      stageEl.setAttribute('data-gl', 'still');
      stageEl.removeAttribute('data-live');
      stageEl.removeAttribute('tabindex');
      if (controlsRow) controlsRow.hidden = true;
      if (three) {
        try { three.controls.dispose(); three.renderer.dispose(); } catch (error) { /* already gone */ }
        if (three.canvas.parentNode) three.canvas.parentNode.removeChild(three.canvas);
      }
      three = null;
    }

    function render() {
      if (!three) return;
      three.renderer.render(three.scene, three.camera);
    }

    function wake() {
      if (!three || !view.inView || frame) return;
      frame = requestAnimationFrame(tick);
    }

    /* Draws only while something moves: the reader's drag settling, or the turn. The frame id stays set while the
       controls update, so their change event cannot start a second loop. */
    function tick() {
      if (!three) { frame = 0; return; }
      var moving = three.controls.update();
      render();
      frame = 0;
      if (view.inView && (view.playing || moving)) frame = requestAnimationFrame(tick);
    }

    function setPlaying(on) {
      view.playing = !!on && view.live && !kit.reduced();
      if (three) three.controls.autoRotate = view.playing;
      if (play) {
        play.textContent = view.playing ? 'Stop turning' : 'Turn it';
        play.setAttribute('aria-pressed', String(view.playing));
        play.hidden = !view.live || kit.reduced();
      }
      wake();
    }

    function show(at) {
      var button = buttons[at];
      var ticket = {};
      var said = 0;
      view.loading = ticket;
      stageEl.removeAttribute('data-live');
      kit.say('Loading the scan of the ' + nameOf(button).toLowerCase() + '…');
      load(at, function (event) {
        if (view.loading !== ticket || !event || !event.total) return;
        var quarter = Math.floor(4 * event.loaded / event.total) * 25;
        if (quarter <= said || quarter >= 100) return;
        said = quarter;
        kit.say('Loading the scan of the ' + nameOf(button).toLowerCase() + ': ' + quarter + ' %');
      }).then(function (piece) {
        if (view.loading !== ticket || !three) return;
        if (three.piece) three.scene.remove(three.piece);
        three.piece = piece.root;
        three.size = piece.size;
        three.scene.add(piece.root);
        fit(true);
        view.live = true;
        stageEl.setAttribute('data-live', '');
        stageEl.setAttribute('data-gl', 'live');
        if (controlsRow) controlsRow.hidden = false;
        kit.say(help(button));
        setPlaying(!view.touched && !kit.reduced());
        render();
        backgroundLoad();
      }, function () {
        if (view.loading !== ticket) return;
        kit.say('The scan of the ' + nameOf(button).toLowerCase() + ' did not load; its picture stays.');
      });
    }

    function fit(front) {
      if (!three || !three.size) return;
      var w = stageEl.clientWidth;
      var h = stageEl.clientHeight;
      if (!w || !h) return;
      three.renderer.setSize(w, h, false);
      if (front) {
        var fitted = frontView(T, three.camera, three.size, w / h);
        three.controls.target.copy(fitted.target);
        three.controls.minDistance = fitted.distance * 0.35;
        three.controls.maxDistance = fitted.distance * 1.8;
        three.home = fitted;
        three.controls.update();
      } else {
        three.camera.aspect = w / h;
        three.camera.updateProjectionMatrix();
      }
      render();
    }

    function turnBy(theta, phi) {
      if (!three) return;
      var offset = three.camera.position.clone().sub(three.controls.target);
      var spherical = new T.Spherical().setFromVector3(offset);
      spherical.theta += theta;
      spherical.phi = Math.min(Math.max(spherical.phi + phi, 0.15), Math.PI / 2 + 0.25);
      offset.setFromSpherical(spherical);
      three.camera.position.copy(three.controls.target).add(offset);
      three.controls.update();
      render();
    }

    function closer(factor) {
      if (!three) return;
      var offset = three.camera.position.clone().sub(three.controls.target);
      var length = Math.min(Math.max(offset.length() * factor, three.controls.minDistance), three.controls.maxDistance);
      three.camera.position.copy(three.controls.target).add(offset.setLength(length));
      three.controls.update();
      render();
    }

    function touched() {
      if (view.touched) return;
      view.touched = true;
      setPlaying(false);
    }

    function build() {
      if (!webgl()) { stageEl.setAttribute('data-gl', 'still'); return; }
      var canvas = document.createElement('canvas');
      canvas.className = 'scan-canvas';
      canvas.setAttribute('aria-hidden', 'true');
      var renderer = makeRenderer(T, canvas, false);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      canvas.addEventListener('webglcontextlost', function (event) { event.preventDefault(); fallBack(); });
      /* A plain wheel scrolls the page; only Ctrl+wheel (a trackpad pinch) reaches the controls' zoom. */
      canvas.addEventListener('wheel', function (event) {
        if (!event.ctrlKey && !event.metaKey) event.stopImmediatePropagation();
        else touched();
      }, { capture: true });
      stageEl.appendChild(canvas);
      var set = stage(T, A, renderer);
      var controls = new A.OrbitControls(set.camera, canvas);
      controls.enablePan = false;
      controls.enableDamping = !kit.reduced();
      controls.dampingFactor = 0.12;
      controls.autoRotateSpeed = TURN_SPEED;
      controls.rotateSpeed = 0.8;
      controls.minPolarAngle = 0.15;
      controls.maxPolarAngle = Math.PI / 2 + 0.25;
      controls.touches = { ONE: T.TOUCH.ROTATE, TWO: T.TOUCH.DOLLY_ROTATE };
      canvas.style.touchAction = 'pan-y';
      controls.addEventListener('start', touched);
      controls.addEventListener('change', wake);
      three = { renderer: renderer, canvas: canvas, scene: set.scene, camera: set.camera, controls: controls, piece: null, size: null };

      stageEl.tabIndex = 0;
      stageEl.addEventListener('keydown', function (event) {
        if (!three || !view.live) return;
        var acted = true;
        if (event.key === 'ArrowLeft') turnBy(KEY_TURN, 0);
        else if (event.key === 'ArrowRight') turnBy(-KEY_TURN, 0);
        else if (event.key === 'ArrowUp') turnBy(0, -KEY_TURN);
        else if (event.key === 'ArrowDown') turnBy(0, KEY_TURN);
        else if (event.key === '+' || event.key === '=') closer(0.85);
        else if (event.key === '-' || event.key === '_') closer(1 / 0.85);
        else if (event.key === 'Home') fit(true);
        else acted = false;
        if (acted) { event.preventDefault(); touched(); }
      });
      if (reset) reset.addEventListener('click', function () { touched(); fit(true); });
      if (play) play.addEventListener('click', function () { view.touched = true; setPlaying(!view.playing); });
      if ('ResizeObserver' in window) new ResizeObserver(function () { fit(false); }).observe(stageEl);
      show(view.current);
    }

    kit.seen(function (shown) {
      view.inView = shown;
      if (shown) wake();
      else if (frame) { cancelAnimationFrame(frame); frame = 0; }
    });
    kit.onMotion(function () {
      if (three) three.controls.enableDamping = !kit.reduced();
      if (kit.reduced()) setPlaying(false);
      else if (play) play.hidden = !view.live;
    });

    var first = buttons.findIndex(function (button) { return button.getAttribute('aria-pressed') === 'true'; });
    choose(first < 0 ? 0 : first, false);
    try { build(); } catch (error) { fallBack(); }
  }

  window.KVScan = { shelf: shelf, still: still };
})();
