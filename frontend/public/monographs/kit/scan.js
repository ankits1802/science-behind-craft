(function () {
  'use strict';

  var FOV = 26;
  var LIFT = 0.2;
  var MARGIN = 1.08;
  var TURN_SPEED = 1.1;
  var KEY_TURN = Math.PI / 24;
  var PLAIN = 0x655c52;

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

  function decodeImage(blob) {
    if (typeof createImageBitmap === 'function') {
      return createImageBitmap(blob, { premultiplyAlpha: 'none', colorSpaceConversion: 'none' }).catch(function () { return viaDataUrl(blob); });
    }
    return viaDataUrl(blob);
  }

  function texturesWithoutBlobUrls(T) {
    return function (parser) {
      return {
        name: 'EXT_texture_webp',
        loadTexture: function (index) {
          var json = parser.json;
          var def = json.textures[index];
          var webp = def && def.extensions && def.extensions.EXT_texture_webp;
          var source = webp ? webp.source : def && def.source;
          var image = source !== undefined ? json.images[source] : null;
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
    loader.register(texturesWithoutBlobUrls(T));
    return loader;
  }

  function settle(T, root, finish) {
    if (finish === 'plain') {
      var plain = new T.MeshStandardMaterial({ color: PLAIN, roughness: 0.62, metalness: 0 });
      root.traverse(function (node) { if (node.isMesh) node.material = plain; });
    }
    root.updateMatrixWorld(true);
    var box = new T.Box3().setFromObject(root, true);
    var centre = box.getCenter(new T.Vector3());
    root.position.x -= centre.x;
    root.position.z -= centre.z;
    root.position.y -= box.min.y;
    root.updateMatrixWorld(true);
    box.setFromObject(root, true);
    return { box: box, extent: box.getSize(new T.Vector3()), centre: box.getCenter(new T.Vector3()) };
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
    return { scene: scene, camera: new T.PerspectiveCamera(FOV, 4 / 3, 0.005, 100) };
  }

  function frontView(T, camera, size, aspect) {
    var vertical = FOV * Math.PI / 360;
    var horizontal = Math.atan(Math.tan(vertical) * aspect);
    var across = Math.hypot(size.extent.x, size.extent.z) / 2;
    var tall = size.extent.y / 2 + across * Math.sin(LIFT);
    var distance = MARGIN * Math.max(tall / Math.tan(vertical), across / Math.tan(horizontal)) + across;
    var target = size.centre.clone();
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
    var posters = stageEl ? Array.prototype.slice.call(stageEl.querySelectorAll('img')) : [];
    var credits = Array.prototype.slice.call(fig.querySelectorAll('[data-credit]'));
    var buttons = Array.prototype.slice.call(fig.querySelectorAll('button[data-scan]'));
    var reset = fig.querySelector('[data-reset]');
    var play = fig.querySelector('[data-play]');
    var controlsRow = fig.querySelector('[data-scan-controls]');
    if (!stageEl || !posters.length || !buttons.length) return;
    var onePosterEach = posters.length === buttons.length;
    var oneCreditEach = credits.length === buttons.length;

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
      if (onePosterEach) {
        posters.forEach(function (poster, index) { poster.hidden = index !== at; });
      } else {
        posters[0].src = button.getAttribute('data-poster');
        posters[0].alt = alt;
      }
      if (oneCreditEach) credits.forEach(function (credit, index) { credit.hidden = index !== at; });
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
          return { root: gltf.scene, size: settle(T, gltf.scene, buttons[at].getAttribute('data-finish')) };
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

    function render() {
      if (three) three.renderer.render(three.scene, three.camera);
    }

    function wake() {
      if (!three || !view.inView || frame) return;
      frame = requestAnimationFrame(tick);
    }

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

    function fallBack() {
      view.live = false;
      setPlaying(false);
      stageEl.setAttribute('data-gl', 'still');
      stageEl.removeAttribute('data-live');
      stageEl.removeAttribute('tabindex');
      if (controlsRow) controlsRow.hidden = true;
      if (three) {
        try { three.controls.dispose(); three.renderer.dispose(); } catch (error) { three = null; }
        if (three && three.canvas.parentNode) three.canvas.parentNode.removeChild(three.canvas);
      }
      three = null;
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
        three.controls.update();
      } else {
        three.camera.aspect = w / h;
        three.camera.updateProjectionMatrix();
      }
      render();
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

    function onKey(event) {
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
    }

    function build() {
      if (!webgl()) { stageEl.setAttribute('data-gl', 'still'); return; }
      var canvas = document.createElement('canvas');
      canvas.className = 'scan-canvas';
      canvas.setAttribute('aria-hidden', 'true');
      var renderer = makeRenderer(T, canvas, false);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      canvas.addEventListener('webglcontextlost', function (event) { event.preventDefault(); fallBack(); });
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
      stageEl.addEventListener('keydown', onKey);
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
    return { dispose: fallBack };
  }

  function load(url, finish) {
    var L = libs();
    return loaderFor(L.T, L.A).loadAsync(url).then(function (gltf) {
      return { root: gltf.scene, size: settle(L.T, gltf.scene, finish) };
    });
  }

  window.KVScan = {
    shelf: shelf,
    still: still,
    load: load,
    stage: function (renderer) {
      var L = libs();
      return stage(L.T, L.A, renderer);
    }
  };
})();
