/* ---------------------------------------------------------------
   BuildBot Kids 3D Maker
   Turns a picture into a 3D preview in the browser. There is no
   download: the visitor orders the print and emails the picture.

   ORDER_EMAIL is where the "Order this print" button sends people.
---------------------------------------------------------------- */
(function () {
  "use strict";
  var ORDER_EMAIL = "gaurav.sharmapsit@gmail.com";

  var stage = document.getElementById("maker-stage");
  if (!stage) return;

  var fileInput = document.getElementById("mk-file");
  var drop = document.getElementById("mk-drop");
  var thumb = document.getElementById("mk-thumb");
  var thumbNote = document.getElementById("mk-thumb-note");
  var sizeIn = document.getElementById("mk-size");
  var heightIn = document.getElementById("mk-height");
  var detailIn = document.getElementById("mk-detail");
  var detailRow = document.getElementById("mk-detail-row");
  var invertIn = document.getElementById("mk-invert");
  var sizeOut = document.getElementById("mk-size-out");
  var heightOut = document.getElementById("mk-height-out");
  var facts = document.getElementById("mk-facts");
  var statusEl = document.getElementById("mk-status");
  var retryBtn = document.getElementById("mk-retry");
  var orderBtn = document.getElementById("mk-order");
  var modeInputs = document.querySelectorAll('input[name="mk-mode"]');
  var swatches = document.querySelectorAll(".mk-swatch");

  var source = null;          // canvas holding the current picture
  var sourceName = "example";
  var isExample = true;
  var color = "#18A9C4";
  var current = null;         // { positions: Float32Array, w, d, h } in millimetres

  function say(msg, bad) { statusEl.textContent = msg || ""; statusEl.classList.toggle("bad", !!bad); }
  function mode() { for (var i = 0; i < modeInputs.length; i++) if (modeInputs[i].checked) return modeInputs[i].value; return "puffy"; }

  /* ---------- picture sampling ---------- */
  function sample(maxSide) {
    var sw = source.width, sh = source.height;
    var k = maxSide / Math.max(sw, sh);
    var w = Math.max(8, Math.round(sw * k)), h = Math.max(8, Math.round(sh * k));
    var c = document.createElement("canvas");
    c.width = w; c.height = h;
    var ctx = c.getContext("2d", { willReadFrequently: true });
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(source, 0, 0, w, h);
    var px = ctx.getImageData(0, 0, w, h).data;
    var lum = new Float32Array(w * h), alpha = new Float32Array(w * h), clear = 0;
    for (var i = 0; i < w * h; i++) {
      var a = px[i * 4 + 3] / 255;
      var l = (0.299 * px[i * 4] + 0.587 * px[i * 4 + 1] + 0.114 * px[i * 4 + 2]) / 255;
      lum[i] = l * a + (1 - a);
      alpha[i] = a;
      if (a < 0.5) clear++;
    }
    return { w: w, h: h, lum: lum, alpha: alpha, cutout: clear > w * h * 0.03 };
  }

  /* ---------- mesh building ---------- */
  function Mesh() { this.data = []; }
  Mesh.prototype.quad = function (a, b, c, d) {
    this.data.push(a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2], a[0], a[1], a[2], c[0], c[1], c[2], d[0], d[1], d[2]);
  };

  /* Blocky mesh from a grid of cell heights (0 = empty). Closed on every side. */
  function columns(hc, w, h, s) {
    var m = new Mesh();
    function at(i, j) { return i < 0 || j < 0 || i >= w || j >= h ? 0 : hc[j * w + i]; }
    for (var j = 0; j < h; j++) {
      for (var i = 0; i < w; i++) {
        var z = hc[j * w + i];
        if (z <= 0) continue;
        var x0 = i * s, x1 = x0 + s, y1 = (h - j) * s, y0 = y1 - s, n;
        m.quad([x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]);
        m.quad([x0, y1, 0], [x1, y1, 0], [x1, y0, 0], [x0, y0, 0]);
        n = at(i + 1, j); if (n < z) m.quad([x1, y0, n], [x1, y1, n], [x1, y1, z], [x1, y0, z]);
        n = at(i - 1, j); if (n < z) m.quad([x0, y1, n], [x0, y0, n], [x0, y0, z], [x0, y1, z]);
        n = at(i, j - 1); if (n < z) m.quad([x1, y1, n], [x0, y1, n], [x0, y1, z], [x1, y1, z]);
        n = at(i, j + 1); if (n < z) m.quad([x0, y0, n], [x1, y0, n], [x1, y0, z], [x0, y0, z]);
      }
    }
    return m.data;
  }

  /* Smooth relief from a grid of point heights, with a flat back. */
  function relief(hz, w, h, s) {
    var m = new Mesh();
    function p(i, j, top) { return [i * s, (h - 1 - j) * s, top ? hz[j * w + i] : 0]; }
    for (var j = 0; j < h - 1; j++) {
      for (var i = 0; i < w - 1; i++) {
        m.quad(p(i, j + 1, 1), p(i + 1, j + 1, 1), p(i + 1, j, 1), p(i, j, 1));
        m.quad(p(i, j, 0), p(i + 1, j, 0), p(i + 1, j + 1, 0), p(i, j + 1, 0));
      }
    }
    for (var a = 0; a < w - 1; a++) {
      m.quad(p(a, h - 1, 0), p(a + 1, h - 1, 0), p(a + 1, h - 1, 1), p(a, h - 1, 1));
      m.quad(p(a + 1, 0, 0), p(a, 0, 0), p(a, 0, 1), p(a + 1, 0, 1));
    }
    for (var b = 0; b < h - 1; b++) {
      m.quad(p(0, b, 0), p(0, b + 1, 0), p(0, b + 1, 1), p(0, b, 1));
      m.quad(p(w - 1, b + 1, 0), p(w - 1, b, 0), p(w - 1, b, 1), p(w - 1, b + 1, 1));
    }
    return m.data;
  }

  /* PUFFY-START */
  /* Rounded figure: the shape swells up in the middle, on the front and the back, like a soft toy.
     solid = 1 where the shape is. Returns a closed mesh, z from 0 to 2 * half. */
  function puffy(solid, w, h, s, half) {
    var INF = 1e9, d = new Float32Array(w * h), i, j, k;
    function at(x, y) { return x < 0 || y < 0 || x >= w || y >= h ? 0 : d[y * w + x]; }
    for (k = 0; k < w * h; k++) d[k] = solid[k] ? INF : 0;
    for (j = 0; j < h; j++) for (i = 0; i < w; i++) {
      k = j * w + i; if (!d[k]) continue;
      d[k] = Math.min(d[k], at(i - 1, j) + 1, at(i, j - 1) + 1, at(i - 1, j - 1) + 1.414, at(i + 1, j - 1) + 1.414);
    }
    var R = 0;
    for (j = h - 1; j >= 0; j--) for (i = w - 1; i >= 0; i--) {
      k = j * w + i; if (!d[k]) continue;
      d[k] = Math.min(d[k], at(i + 1, j) + 1, at(i, j + 1) + 1, at(i + 1, j + 1) + 1.414, at(i - 1, j + 1) + 1.414);
      if (d[k] > R) R = d[k];
    }
    if (R < 2) return null;
    var RIM = Math.min(0.6, half * 0.5), z = new Float32Array(w * h);
    for (k = 0; k < w * h; k++) {
      if (!d[k]) continue;
      var t = 1 - Math.min(d[k], R) / R;
      z[k] = Math.max(RIM, half * Math.sqrt(1 - t * t));
    }
    /* soften the ridges the distance map leaves */
    for (var pass = 0; pass < 2; pass++) {
      var zz = new Float32Array(z);
      for (j = 1; j < h - 1; j++) for (i = 1; i < w - 1; i++) {
        k = j * w + i; if (!d[k]) continue;
        var sum = 0, n = 0;
        for (var b = -1; b <= 1; b++) for (var a = -1; a <= 1; a++) { var q = (j + b) * w + i + a; if (d[q]) { sum += zz[q]; n++; } }
        z[k] = Math.max(RIM, sum / n);
      }
    }
    function quadIn(x, y) { return x >= 0 && y >= 0 && x < w - 1 && y < h - 1 && solid[y * w + x] && solid[y * w + x + 1] && solid[(y + 1) * w + x] && solid[(y + 1) * w + x + 1]; }
    function P(x, y, sign) { return [x * s, (h - 1 - y) * s, half + sign * z[y * w + x]]; }
    var m = new Mesh(), count = 0;
    function wall(x0, y0, x1, y1) { m.quad(P(x0, y0, -1), P(x1, y1, -1), P(x1, y1, 1), P(x0, y0, 1)); }
    for (j = 0; j < h - 1; j++) for (i = 0; i < w - 1; i++) {
      if (!quadIn(i, j)) continue;
      count++;
      m.quad(P(i, j + 1, 1), P(i + 1, j + 1, 1), P(i + 1, j, 1), P(i, j, 1));
      m.quad(P(i, j, -1), P(i + 1, j, -1), P(i + 1, j + 1, -1), P(i, j + 1, -1));
      if (!quadIn(i, j + 1)) wall(i, j + 1, i + 1, j + 1);
      if (!quadIn(i + 1, j)) wall(i + 1, j + 1, i + 1, j);
      if (!quadIn(i, j - 1)) wall(i + 1, j, i, j);
      if (!quadIn(i - 1, j)) wall(i, j, i, j + 1);
    }
    return count < 8 ? null : m.data;
  }
  /* PUFFY-END */

  function build() {
    var kind = mode();
    var sizeMm = +sizeIn.value, heightMm = +heightIn.value, thr = +detailIn.value / 100, invert = invertIn.checked;
    var img, w, h, s, data, total, i;

    if (kind === "relief") {
      img = sample(150); w = img.w; h = img.h; s = sizeMm / Math.max(w - 1, h - 1);
      var soft = new Float32Array(w * h);
      for (var j = 0; j < h; j++) for (i = 0; i < w; i++) {
        var sum = 0, cnt = 0;
        for (var dj = -1; dj <= 1; dj++) for (var di = -1; di <= 1; di++) {
          var ii = i + di, jj = j + dj;
          if (ii >= 0 && jj >= 0 && ii < w && jj < h) { sum += img.lum[jj * w + ii]; cnt++; }
        }
        soft[j * w + i] = sum / cnt;
      }
      var hz = new Float32Array(w * h), BASE = 1.2;
      for (i = 0; i < w * h; i++) hz[i] = BASE + (invert ? soft[i] : 1 - soft[i]) * heightMm;
      data = relief(hz, w, h, s);
      total = BASE + heightMm;
      return { positions: new Float32Array(data), w: (w - 1) * s, d: (h - 1) * s, h: total };
    }

    img = sample(180); w = img.w; h = img.h; s = sizeMm / Math.max(w, h);
    var ink = new Uint8Array(w * h);
    for (i = 0; i < w * h; i++) {
      var on = img.cutout ? img.alpha[i] > 0.5 : img.lum[i] < thr;
      ink[i] = (invert && !img.cutout ? !on : on) ? 1 : 0;
    }
    var hc = new Float32Array(w * h);
    if (kind === "raised") {
      var PLATE = 2;
      for (i = 0; i < w * h; i++) hc[i] = PLATE + (ink[i] ? heightMm : 0);
      total = PLATE + heightMm;
    } else {
      /* Solid shape: everything the outside can't reach becomes solid. */
      var outside = new Uint8Array(w * h), stack = [];
      function seed(x, y) { var k = y * w + x; if (!ink[k] && !outside[k]) { outside[k] = 1; stack.push(k); } }
      for (i = 0; i < w; i++) { seed(i, 0); seed(i, h - 1); }
      for (i = 0; i < h; i++) { seed(0, i); seed(w - 1, i); }
      while (stack.length) {
        var k = stack.pop(), x = k % w, y = (k - x) / w;
        if (x > 0) seed(x - 1, y);
        if (x < w - 1) seed(x + 1, y);
        if (y > 0) seed(x, y - 1);
        if (y < h - 1) seed(x, y + 1);
      }
      var filled = 0, minX = w, maxX = -1, minY = h, maxY = -1;
      for (i = 0; i < w * h; i++) if (!outside[i]) {
        filled++;
        var cx = i % w, cy = (i - cx) / w;
        if (cx < minX) minX = cx; if (cx > maxX) maxX = cx;
        if (cy < minY) minY = cy; if (cy > maxY) maxY = cy;
      }
      if (filled < 12) return null;
      /* Crop to the shape so the size slider measures the shape itself. */
      var cw = maxX - minX + 1, ch = maxY - minY + 1, crop = new Float32Array(cw * ch);
      for (var yy = 0; yy < ch; yy++) for (var xx = 0; xx < cw; xx++) {
        if (!outside[(yy + minY) * w + xx + minX]) crop[yy * cw + xx] = heightMm;
      }
      hc = crop; w = cw; h = ch; s = sizeMm / Math.max(w, h);
      total = heightMm;
      if (kind === "puffy") {
        var mask = new Uint8Array(w * h);
        for (i = 0; i < w * h; i++) mask[i] = hc[i] > 0 ? 1 : 0;
        var half = Math.min(heightMm * 1.5, sizeMm * 0.3);
        s = sizeMm / Math.max(w - 1, h - 1);
        data = puffy(mask, w, h, s, half);
        if (!data) return null;
        return { positions: new Float32Array(data), w: (w - 1) * s, d: (h - 1) * s, h: half * 2 };
      }
    }
    data = columns(hc, w, h, s);
    return { positions: new Float32Array(data), w: w * s, d: h * s, h: total };
  }

  /* ---------- 3D preview ---------- */
  var three = null;
  function setupPreview() {
    if (typeof THREE === "undefined") return null;
    try {
      var renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      stage.appendChild(renderer.domElement);
      var scene = new THREE.Scene();
      var camera = new THREE.PerspectiveCamera(35, 1, 1, 5000);
      scene.add(new THREE.HemisphereLight(0xffffff, 0x8fa9b5, 0.85));
      var sun = new THREE.DirectionalLight(0xffffff, 0.75);
      sun.position.set(0.5, 1.0, 1.3);
      scene.add(sun);
      var turn = new THREE.Group(), tilt = new THREE.Group();
      tilt.add(turn); scene.add(tilt);
      tilt.rotation.x = -1.0;
      var t = { renderer: renderer, scene: scene, camera: camera, turn: turn, tilt: tilt, mesh: null, dist: 300, auto: true };

      function resize() {
        var w = stage.clientWidth, h = stage.clientHeight;
        if (!w || !h) return;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      }
      window.addEventListener("resize", resize);
      resize();
      t.resize = resize;

      var dragging = false, lx = 0, ly = 0;
      var el = renderer.domElement;
      el.style.touchAction = "none";
      el.addEventListener("pointerdown", function (e) { dragging = true; t.auto = false; lx = e.clientX; ly = e.clientY; try { el.setPointerCapture(e.pointerId); } catch (x) {} });
      el.addEventListener("pointermove", function (e) {
        if (!dragging) return;
        turn.rotation.z += (e.clientX - lx) * 0.01;
        tilt.rotation.x = Math.max(-1.55, Math.min(0.1, tilt.rotation.x + (e.clientY - ly) * 0.01));
        lx = e.clientX; ly = e.clientY;
      });
      function stop() { dragging = false; }
      el.addEventListener("pointerup", stop);
      el.addEventListener("pointercancel", stop);
      el.addEventListener("wheel", function (e) { e.preventDefault(); t.zoom = Math.max(0.5, Math.min(2.5, (t.zoom || 1) * (e.deltaY > 0 ? 1.08 : 0.93))); }, { passive: false });

      var still = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      (function frame() {
        if (t.auto && !still) turn.rotation.z += 0.006;
        camera.position.set(0, 0, t.dist * (t.zoom || 1));
        camera.lookAt(0, 0, 0);
        renderer.render(scene, camera);
        requestAnimationFrame(frame);
      })();
      return t;
    } catch (e) { return null; }
  }

  function show(model) {
    if (!three) return;
    if (three.mesh) { three.turn.remove(three.mesh); three.mesh.geometry.dispose(); three.mesh.material.dispose(); three.mesh = null; }
    if (!model) return;
    var geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(model.positions, 3));
    geo.computeVertexNormals();
    var mesh = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: color, roughness: 0.62, metalness: 0.05 }));
    mesh.position.set(-model.w / 2, -model.d / 2, -model.h / 2);
    three.turn.add(mesh);
    three.mesh = mesh;
    three.dist = Math.max(model.w, model.d, model.h * 2) * 2.1;
    three.resize();
  }

  /* ---------- update loop ---------- */
  var MODE_NAMES = { puffy: "Rounded 3D figure", solid: "Solid shape", raised: "Raised drawing", relief: "Photo relief" };
  var timer = null;
  function refresh() { clearTimeout(timer); timer = setTimeout(update, 120); }

  function update() {
    var kind = mode();
    detailRow.hidden = kind === "relief";
    sizeOut.textContent = sizeIn.value + " mm (" + (sizeIn.value / 25.4).toFixed(1) + " in)";
    heightOut.textContent = heightIn.value + " mm";
    if (!source) return;
    var model = null;
    try { model = build(); } catch (e) { model = null; }
    current = model;
    show(model);
    orderBtn.setAttribute("aria-disabled", model ? "false" : "true");
    if (!model) {
      facts.textContent = "";
      say("We couldn't find a shape in this picture. Try moving the Detail slider, or use a darker drawing on white paper.", true);
      return;
    }
    var tris = model.positions.length / 9;
    facts.textContent = MODE_NAMES[kind] + " · " + model.w.toFixed(0) + " × " + model.d.toFixed(0) + " × " + model.h.toFixed(1) + " mm · " + tris.toLocaleString() + " triangles";
    say(isExample ? "This is an example. Upload your own picture to make your model." : (three ? "Drag the model to turn it around." : "Your model is ready, but the 3D preview isn't available in this browser."));
    var body = "Hi BuildBot Kids,\n\nI used the 3D Maker and would like this printed. I've attached my picture" + (isExample ? "" : " (" + sourceName + ")") + ".\n\n" +
      "Style: " + MODE_NAMES[kind] + "\nSize: " + model.w.toFixed(0) + " x " + model.d.toFixed(0) + " x " + model.h.toFixed(1) + " mm\nHeight setting: " + heightIn.value + " mm\nDetail setting: " + detailIn.value + (invertIn.checked ? "\nLight and dark flipped: yes" : "") + "\n" +
      "Color:\nQuantity:\nShipping address:\nMy email address:\nNotes:\n";
    orderBtn.href = "mailto:" + ORDER_EMAIL + "?subject=" + encodeURIComponent("Print my 3D Maker picture") + "&body=" + encodeURIComponent(body);
  }

  /* ---------- loading pictures ---------- */
  function setSource(canvas, name, example) {
    source = canvas; sourceName = name; isExample = example;
    thumb.width = canvas.width; thumb.height = canvas.height;
    thumb.getContext("2d").drawImage(canvas, 0, 0);
    thumbNote.textContent = example ? "Example picture" : name;
    update();
  }

  function loadFile(file) {
    if (!file) return;
    if (!/^image\/(png|jpeg|webp|gif|bmp)$/.test(file.type)) { say("That file isn't a picture we can read. Use a JPG or PNG.", true); return; }
    var url = URL.createObjectURL(file), img = new Image();
    img.onload = function () {
      var k = Math.min(1, 900 / Math.max(img.naturalWidth, img.naturalHeight));
      var c = document.createElement("canvas");
      c.width = Math.max(1, Math.round(img.naturalWidth * k));
      c.height = Math.max(1, Math.round(img.naturalHeight * k));
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url);
      setSource(c, file.name || "my-picture", false);
    };
    img.onerror = function () { URL.revokeObjectURL(url); say("We couldn't open that picture. Try a different JPG or PNG.", true); };
    img.src = url;
  }

  function exampleCanvas() {
    var c = document.createElement("canvas");
    c.width = 600; c.height = 600;
    var x = c.getContext("2d");
    x.fillStyle = "#fff"; x.fillRect(0, 0, 600, 600);
    x.strokeStyle = "#111"; x.fillStyle = "#111"; x.lineWidth = 26; x.lineJoin = "round"; x.lineCap = "round";
    x.beginPath();
    for (var i = 0; i < 10; i++) {
      var r = i % 2 ? 110 : 250, a = -Math.PI / 2 + i * Math.PI / 5;
      x[i ? "lineTo" : "moveTo"](300 + r * Math.cos(a), 310 + r * Math.sin(a));
    }
    x.closePath(); x.stroke();
    x.beginPath(); x.arc(255, 300, 16, 0, 7); x.arc(345, 300, 16, 0, 7); x.fill();
    x.beginPath(); x.lineWidth = 14; x.arc(300, 330, 48, 0.25, Math.PI - 0.25); x.stroke();
    return c;
  }

  fileInput.addEventListener("change", function () { loadFile(fileInput.files && fileInput.files[0]); });
  ["dragenter", "dragover"].forEach(function (ev) { drop.addEventListener(ev, function (e) { e.preventDefault(); drop.classList.add("over"); }); });
  ["dragleave", "drop"].forEach(function (ev) { drop.addEventListener(ev, function (e) { e.preventDefault(); drop.classList.remove("over"); }); });
  drop.addEventListener("drop", function (e) { loadFile(e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0]); });

  [sizeIn, heightIn, detailIn].forEach(function (n) { n.addEventListener("input", refresh); });
  invertIn.addEventListener("change", refresh);
  modeInputs.forEach(function (n) { n.addEventListener("change", refresh); });
  swatches.forEach(function (b) {
    b.addEventListener("click", function () {
      color = b.dataset.color;
      swatches.forEach(function (o) { o.setAttribute("aria-pressed", o === b ? "true" : "false"); });
      if (three && three.mesh) three.mesh.material.color.set(color);
    });
  });

  retryBtn.addEventListener("click", function () { fileInput.value = ""; fileInput.click(); });
  orderBtn.addEventListener("click", function (e) { if (!current) e.preventDefault(); });

  three = setupPreview();
  if (!three) stage.classList.add("no-3d");
  setSource(exampleCanvas(), "example", true);
})();
