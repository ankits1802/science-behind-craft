(function () {
  "use strict";

  var TEXTURE_SIDE = 2048;

  var held = {};

  function posed(piece) {
    var T = window.THREE;
    return window.KVScan.load(piece.url, piece.finish).then(function (loaded) {
      var holder = new T.Group();
      holder.add(loaded.root);
      holder.scale.setScalar(piece.sizeM / loaded.size.extent.y);
      if (piece.rests !== "stands") holder.rotation.x = -Math.PI / 2;
      var outer = new T.Group();
      outer.add(holder);
      outer.updateMatrixWorld(true);
      var box = new T.Box3().setFromObject(holder, true);
      var centre = box.getCenter(new T.Vector3());
      holder.position.set(-centre.x, -box.min.y, -centre.z);
      outer.updateMatrixWorld(true);
      return outer;
    });
  }

  function sized(piece) {
    var key = piece.url + "|" + piece.sizeM + "|" + piece.rests;
    if (!held[key]) {
      held[key] = posed(piece);
      held[key].catch(function () {
        delete held[key];
      });
    }
    return held[key];
  }

  function jpeg(image) {
    var shrink = Math.min(1, TEXTURE_SIDE / Math.max(image.width, image.height));
    var canvas = document.createElement("canvas");
    canvas.width = Math.round(image.width * shrink);
    canvas.height = Math.round(image.height * shrink);
    canvas.getContext("2d").drawImage(image, 0, 0, canvas.width, canvas.height);
    return new Promise(function (done, failed) {
      canvas.toBlob(
        function (blob) {
          if (!blob) {
            failed(new Error("a scan texture could not be written"));
            return;
          }
          blob.arrayBuffer().then(function (bytes) {
            done(new Uint8Array(bytes));
          }, failed);
        },
        "image/jpeg",
        0.9
      );
    });
  }

  function vectors(attribute, matrix, normalise) {
    var vector = new window.THREE.Vector3();
    var out = new Float32Array(attribute.count * 3);
    for (var at = 0; at < attribute.count; at += 1) {
      vector.fromBufferAttribute(attribute, at).applyMatrix3(matrix.linear);
      if (normalise) vector.normalize();
      else vector.add(matrix.shift);
      vector.toArray(out, at * 3);
    }
    return out;
  }

  function coordinates(attribute, map) {
    if (!attribute) return null;
    var point = new window.THREE.Vector2();
    var out = new Float32Array(attribute.count * 2);
    if (map) map.updateMatrix();
    for (var at = 0; at < attribute.count; at += 1) {
      point.fromBufferAttribute(attribute, at);
      if (map) point.applyMatrix3(map.matrix);
      out[at * 2] = point.x;
      out[at * 2 + 1] = 1 - point.y;
    }
    return out;
  }

  function order(geometry) {
    if (geometry.index) return Array.from(geometry.index.array);
    return Array.from({ length: geometry.attributes.position.count }, function (unused, at) {
      return at;
    });
  }

  function mesh(node) {
    var T = window.THREE;
    var geometry = node.geometry;
    var material = node.material;
    var place = {
      linear: new T.Matrix3().setFromMatrix4(node.matrixWorld),
      shift: new T.Vector3().setFromMatrixPosition(node.matrixWorld)
    };
    var turn = { linear: new T.Matrix3().getNormalMatrix(node.matrixWorld) };
    var out = {
      positions: vectors(geometry.attributes.position, place, false),
      normals: geometry.attributes.normal ? vectors(geometry.attributes.normal, turn, true) : null,
      uvs: coordinates(geometry.attributes.uv, material.map),
      indices: order(geometry),
      color: [material.color.r, material.color.g, material.color.b],
      image: null,
      unlit: !!material.isMeshBasicMaterial
    };
    if (!material.map || !material.map.image) return Promise.resolve(out);
    return jpeg(material.map.image).then(function (bytes) {
      out.image = bytes;
      return out;
    });
  }

  function meshes(piece) {
    return sized(piece).then(function (root) {
      var found = [];
      root.traverse(function (node) {
        if (node.isMesh) found.push(mesh(node));
      });
      return Promise.all(found);
    });
  }

  function reticle() {
    var T = window.THREE;
    var ring = new T.Mesh(
      new T.RingGeometry(0.045, 0.06, 40).rotateX(-Math.PI / 2),
      new T.MeshBasicMaterial({ color: 0xffffff })
    );
    ring.matrixAutoUpdate = false;
    ring.visible = false;
    return ring;
  }

  function setDown(view) {
    if (!view.ring.visible || !view.model) return;
    var eye = new window.THREE.Vector3().setFromMatrixPosition(view.renderer.xr.getCamera().matrixWorld);
    view.model.position.setFromMatrixPosition(view.ring.matrix);
    view.model.rotation.y = Math.atan2(eye.x - view.model.position.x, eye.z - view.model.position.z);
    view.model.visible = true;
    view.placed();
  }

  function track(view, frame) {
    if (!frame || !view.source) return;
    var hits = frame.getHitTestResults(view.source);
    var pose = hits.length ? hits[0].getPose(view.renderer.xr.getReferenceSpace()) : null;
    view.ring.visible = !!pose;
    if (pose) view.ring.matrix.fromArray(pose.transform.matrix);
  }

  function aim(view, session) {
    session
      .requestReferenceSpace("viewer")
      .then(function (space) {
        return session.requestHitTestSource({ space: space });
      })
      .then(
        function (source) {
          view.source = source;
        },
        function () {
          session.end();
        }
      );
  }

  function bring(view, set, session, piece) {
    sized(piece).then(
      function (model) {
        view.model = model;
        model.visible = false;
        set.scene.add(model);
        piece.onReady();
      },
      function () {
        piece.onFailed();
        session.end();
      }
    );
  }

  function run(session, piece) {
    var T = window.THREE;
    var renderer = new T.WebGLRenderer({ antialias: true, alpha: true });
    var set = window.KVScan.stage(renderer);
    var view = { renderer: renderer, ring: reticle(), model: null, source: null, placed: piece.onPlaced };
    set.scene.add(view.ring);
    renderer.xr.enabled = true;
    renderer.xr.setReferenceSpaceType("local");
    bring(view, set, session, piece);
    session.addEventListener("select", function () {
      setDown(view);
    });
    session.addEventListener("end", function () {
      renderer.setAnimationLoop(null);
      renderer.dispose();
      piece.onEnd();
    });
    return renderer.xr.setSession(session).then(function () {
      aim(view, session);
      renderer.setAnimationLoop(function (time, frame) {
        track(view, frame);
        renderer.render(set.scene, set.camera);
      });
      return {
        end: function () {
          session.end();
        }
      };
    });
  }

  function place(piece) {
    var wanted = {
      requiredFeatures: ["hit-test"],
      optionalFeatures: ["dom-overlay"],
      domOverlay: { root: piece.overlay }
    };
    return navigator.xr.requestSession("immersive-ar", wanted).then(function (session) {
      return run(session, piece);
    });
  }

  window.KVScanAR = { place: place, meshes: meshes, posed: posed };
})();
